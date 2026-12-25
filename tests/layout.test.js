// Run with node tests/layout.test.js. All fixtures are synthetic and offline.
const {strict:assert}=require('node:assert');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const plugin=vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','bootstrap.js'),'utf8'),plugin);
const box=[0,0,600,800];
function line(text,x,y,w=4,fontName='Serif',h=8){
 return Array.from(text,(c,i)=>({c,rect:[x+i*w,y,x+(i+1)*w,y+h],
   fontName,fontSize:h,baseline:y,lineBreakAfter:i===text.length-1,paragraphBreakAfter:i===text.length-1}));
}
function plan(...lines){
 const page={chars:lines.flat(),viewBox:box};
 return plugin.layoutRows(page,plugin.pageLayout(page,box));
}
const margins=plan(line('Page 2 of 7',400,765),line('Keep measurements 1 2 3.',65,610),
 ...Array.from({length:12},(_,i)=>line(String(i+1),24,710-15*i)));
assert.equal(margins.length,1);assert.equal(margins[0].en,'Keep measurements 1 2 3.');
const table=plan(line('TABLE III',125,610),line('Mean speed',120,600),
 line('Group',82,580),line('Speed',178,580),line('A',82,566),line('25',178,566),
 line('B',82,554),line('30',178,554),line('Table IV shows further results.',70,510));
assert.equal(table[0].block,'table:III');assert.equal(table[1].en,'Table IV shows further results.');
assert.equal(table.length,2);
const eq=plan(line('The result is given by:',60,600),line('x = a + b',110,576,5,'CMMI10'),
 line('(1)',277,576),line('The next sentence stays in the text.',60,550));
assert.equal(eq.length,3);assert.equal(eq[1].block,'equation:1');
// Some PDFs report paragraph breaks on both sides of scripts. The cached
// translation may also have moved the base to the middle of the clause.
const broken=[line('Measured f',60,550,4,'CMMI10',10),line('max',100,548.5,3,'CMR7',7),
 line('and x',115,550,4,'CMMI10',10),line('2',135,554,3,'CMR7',7),line('are shown.',141,550,4,'Serif',10)];
for(const part of [broken[0],broken[2]])for(const c of part.slice(0,-1))c.fontName='Serif';
const original=JSON.stringify(broken),rejoined=plan(...broken);
assert.equal(JSON.stringify(broken),original);
assert.equal(rejoined.length,1);
assert.equal(rejoined[0].en,'Measured fmax and x2 are shown.');
assert.equal(plugin.maskRow(rejoined[0]).body,'Measured ⟦M0⟧ and ⟦M1⟧ are shown.');
assert.equal(rejoined[0].inline[0].bits[1].mode,'sub');
assert.equal(rejoined[0].inline[1].bits[1].mode,'sup');
const fragments=[{en:'Measured f',zh:'测得的 f 值'},{en:'max',zh:'最大'},
 {en:'and x',zh:'和 x'},{en:'2',zh:'2'},{en:'are shown.',zh:'如图所示。'}];
const stored=JSON.stringify(fragments);
assert.equal(plugin.repairCachedScripts(rejoined,fragments)[0].zh,'测得的 fmax 值和 x2如图所示。');
assert.equal(JSON.stringify(fragments),stored);
assert.equal(plan(broken[0],broken[1],line('New paragraph',60,530)).length,2);
assert.equal(plan(broken[0],line('max',325,548.5,3,'CMMI7',7)).length,2);
assert.equal(plan(broken[0],line('max',100,535,3,'CMMI7',7)).length,2);
const figure=plan(line('(a) First panel',70,610),line('(b) Second panel',345,610),
 line('Fig. 2. Two example panels.',60,590),line('This paragraph must stay.',60,555));
assert.equal(figure.length,2);assert.equal(figure[0].block,'figure:2');
const saved=[{en:'1 2 3 4 5 6',zh:'1 2 3 4 5 6'},{en:figure[0].en,zh:'图2。示例。'},{en:figure[1].en,zh:'保留本段。'}];
const before=JSON.stringify(saved),reuse=plugin.reuseLayout(figure,saved);
assert.equal(reuse[1].zh,'保留本段。');assert.equal(JSON.stringify(saved),before);
async function translations(){
 const calls=[],pending=new Map(),job={progress(){}};
 plugin.translateStrings=async items=>{calls.push(...items);return items};
 const a=[{en:'An example paragraph with x that crosses',inline:[{raw:'x',offset:26}]}];
 const b=[{en:'the page boundary without a full stop.'}];
 assert.equal(a[0].en[26],'x');
 assert.equal((await plugin.translateLayout(a,b,job,pending))[0].zh,a[0].en);
 assert.equal((await plugin.translateLayout(b,null,job,pending))[0].zh,b[0].en);
 assert.equal(calls.length,1);assert.match(calls[0],/example paragraph with ⟦M0⟧.*⟦P⟧/);
 await plugin.translateLayout(eq,null,job,pending);
 assert(!calls.some(s=>s.includes('a + b')));
 plugin.translateStrings=async items=>items.map(s=>s.replace(/⟦M0⟧/g,''));
 assert.equal((await plugin.translateLayout(a,null,job,pending))[0].zh,a[0].en);
}
translations().then(()=>console.log('Layout and translation tests passed.')).catch(err=>{console.error(err);process.exitCode=1});
