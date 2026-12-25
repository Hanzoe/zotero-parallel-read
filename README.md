# Zotero Parallel Read

**[Download v1.7.1 for Zotero 10 (.xpi)](https://github.com/Hanzoe/zotero-parallel-read/releases/download/v1.7.1/Zotero-Parallel-Read-1.7.1.xpi)** · [简体中文](README.zh-CN.md) · [All releases](https://github.com/Hanzoe/zotero-parallel-read/releases)

Read a PDF alongside its Simplified Chinese translation in Zotero 10. Click either pane to find the matching passage. Highlight, underline or comment in the translation and Zotero saves the annotation on the original PDF.

**Fixed in 1.7.1** · Some PDFs split a variable and its subscript or superscript into separate paragraphs. Text-only mode now keeps recognized expressions such as f<sub>max</sub> and x<sup>2</sup> together, even when the translated sentence changes word order.

Translate papers over 10 MB without installing Style or entering an API key. The default mode sends extracted text to Microsoft. Your PDF, images and Zotero annotations stay on your device.

![Zotero showing an English PDF and a Chinese translation with the same yellow highlight and blue underline in both panes](docs/images/en-reading.png)

*The yellow highlight and blue underline each represent one Zotero annotation. These screenshots use a sample PDF and a prepared Chinese translation.*

## Install

1. **[Download the XPI](https://github.com/Hanzoe/zotero-parallel-read/releases/download/v1.7.1/Zotero-Parallel-Read-1.7.1.xpi)** and keep the file intact. If you use the Releases page, choose the file ending in `.xpi` under **Assets**. The source archives are for developers.
2. In **Zotero 10**, open **Tools → Plugins**. Click the gear in the upper right, choose **Install Plugin From File…**, and select the XPI. You can also [drag the XPI into the Plugins window](https://www.zotero.org/support/plugins).
3. Open a PDF in a tab in Zotero’s main window. Look for **Bilingual** in the PDF toolbar or **A文** on the right. Reopen the tab if the button is missing.

Tested with Zotero 10.0.10. Install updates manually with the same steps. The controls follow Zotero’s language, using Simplified Chinese for Chinese locales and English otherwise. Microsoft translation currently targets **Simplified Chinese** in both interfaces.

> **Upgrading?** Your automatic translation setting carries over. If you enabled it before, clicking **Bilingual** on an untranslated paper can immediately send its text to Microsoft. To turn it off first, open a paper with an existing translation and clear **Settings → Translate new papers when I click Bilingual**.

Already translated a paper in text-only mode with 1.6.0 or 1.7.0? Close and reopen **Bilingual** to refresh the layout locally. The plugin reuses cached translations without resending the text or overwriting the cache. If it cannot reliably match a split expression to its variable, check the original PDF.

## Translate your first PDF

1. Click **Bilingual**. If the paper already has a local translation or a downloaded Style attachment, the sidebar displays it.
2. On a fresh install, automatic translation is off. For a new paper, read the notice at the bottom of the sidebar. **Only proceed if you can share the paper’s text with Microsoft.** Text can include captions, references and appendices.
3. Click **Enable and translate**. Watch the page count in the sidebar. Each completed page is saved on this device.

<img src="docs/images/en-enable.png" width="435" alt="The text-only notice names Microsoft as the recipient and shows the Enable and translate button">

For subsequent papers, click **Bilingual** or **A文** to start if no translation exists. Opening a PDF or switching tabs alone does not start translation. Use **Stop** to pause. After a page has been saved, **Resume text translation** skips completed pages.

## What gets sent and saved?

| Mode | Sent for translation | Where to find the result |
| --- | --- | --- |
| **Text only** (default) | The plugin extracts text locally and sends it to Microsoft. Recognized figures, tables and display equations are cropped locally from the original PDF. | On this device, in the Zotero profile. No new attachment is created. |
| **Ethereal Style** (optional) | Style uploads the full PDF to MinerU for parsing and passes text to its configured translation service. | An HTML attachment under the Zotero item. |
| **Doubao** (optional) | Selected pages’ text or missing captions go to Volcengine Ark. Requires your own API key and may incur charges. | On this device, in a separate cache. |

**Files over 10 MB** always use text only for automatic translation through Parallel Read. There is no need to compress or split the PDF. For files up to 10 MB, you can [install Ethereal Style](https://github.com/MuiseDestiny/zotero-style/releases/latest) and clear **Settings → Send text only for all files (recommended)** to use Style for new translations. Style’s own commands are independent of this setting.

To remove a Microsoft translation, choose **Settings → Clear text-only translation for this PDF**. The original PDF, annotations and other translations are kept.

## Read side by side

| To do this | In the reader |
| --- | --- |
| Find the corresponding passage | Click a paragraph in either pane. The temporary marker disappears when you move on. |
| Compare distant passages | Turn **Sync** off to scroll independently. Click a paragraph to jump across even with Sync off. |
| Check the wording | Click **Original** to show the source above each translation. Use **A− / A+** or drag the divider to adjust the layout. |
| Inspect an equation, figure or table | Click **Enlarge** on its card. Press **Esc** to return. |
| Take notes | Click **Notes** to use Zotero’s editor. Click **A文** to return to the translation. |

## Highlight, underline and comment

**From the PDF**, highlight or underline as usual. Matching translated sentences pick up the same color, including marks you made before opening the sidebar.

**From the translation**, select text within one paragraph and check the source preview. To save a mark immediately, choose **Highlight** or **Underline**, then click a color. To write a comment, click **Add comment** *before* picking a color.

| 1. Check the source sentence | 2. Choose a color, write and save |
| :---: | :---: |
| <img src="docs/images/en-select.png" width="239" alt="Selection menu showing eight colors, Highlight, Underline, a source sentence and Add comment"> | <img src="docs/images/en-comment.png" width="298" alt="Comment editor with a translated excerpt, a blue underline and Save comment"> |

Click **Save comment** or press **⌘ + Enter** on macOS or **Ctrl + Enter** on Windows and Linux. Zotero stores the original sentence as the annotation text and your exact translated selection above your comment. A short selection can mark a whole source sentence.

Click an existing mark in the translation to edit its comment, color or type. Clearing your own comment and saving keeps the mark and any recognized excerpt. **Delete PDF annotation** removes the linked annotation from both panes.

## Troubleshooting

| What you see | What to try |
| --- | --- |
| Translation stopped | Check your connection and click **Resume text translation**. If no page was saved, click **Microsoft text translation** to retry. |
| A scan has no selectable text | Run OCR locally first. Text-only mode cannot read words embedded in images. |
| A file exceeds MinerU’s 10 MB limit | Open **Bilingual** in Parallel Read with **Send text only for all files** checked. You can leave the original file intact. |
| An existing Style translation is missing or incomplete | Download the HTML attachment under the same item. Look at the end of the sidebar for unmatched passages. A partial attachment can omit captions or appendices and will not be resubmitted automatically. |
| Style command unavailable | Enable Ethereal Style in **Tools → Plugins**, or switch back to text only. |
| A selection cannot be matched | Try one distinct sentence in an editable PDF. Scans, repeated text, equations and page breaks can prevent reliable alignment. |

<details>
<summary>Figures, tables and equations</summary>

- **Figures and tables** · The reader uses captions such as “Fig. 2” and “TABLE III” to locate plots and tables. Translated captions appear when available. Labels and values inside the crop stay in the original language.
- **Equations** · Text-only mode displays recognized standalone equations as local PDF crops. For new translations it also protects recognized inline math. Style attachments can display supported MathML.
- **Page breaks** · The reader filters recurring headers, margin line numbers and page labels. **Continued** marks likely paragraph continuations. New text-only translations try to translate both parts together.

Check the original PDF if a crop looks incomplete. Multi-page tables, uncommon math fonts and unusual layouts can confuse detection. Scans need a searchable text layer.

</details>

<details>
<summary>Optional Doubao translation, privacy and local files</summary>

Open **Settings → Other translation options · Doubao** and enter your Volcengine Ark model or endpoint ID and [API key](https://console.volcengine.com/ark/region:ark+cn-beijing/apiKey). Click **Save**, then choose **Doubao page** or **Doubao document**. This option translates into Simplified Chinese and may incur charges. A Doubao browser login does not provide an API key. Keys stay in memory by default unless you opt into Zotero’s login manager.

After confirmation, Doubao receives extracted page text or missing caption text through the Ark endpoint in Beijing. The plugin does not send the PDF file, images or Zotero notes to Doubao. Page translation resumes from saved pages. Clearing page translations leaves the separate caption cache intact.

Style attachments and native annotations may sync through Zotero. The `parallel-read` folder in the Zotero profile holds local plaintext caches and a `.ink.json` index for translated selections. Changing devices or replacing a translation can affect exact positioning. To clear all local caches, quit Zotero and move that folder out of the profile.

</details>

<details>
<summary>Build the XPI from source</summary>

Run the offline layout tests with `node tests/layout.test.js`. To package the plugin, run this command in the repository root with `zip` installed.

```sh
zip -X Zotero-Parallel-Read-1.7.1.xpi bootstrap.js manifest.json _locales/en/messages.json _locales/zh_CN/messages.json
```

The plugin relies on Zotero 10 reader internals, a Microsoft translation endpoint and, optionally, Style APIs. Changes to these services can affect compatibility. UI strings live in `bootstrap.js` and metadata translations in `_locales/`.

</details>
