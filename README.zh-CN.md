# Zotero 双语阅读

**[下载 v1.5.2 安装包（.xpi）](https://github.com/Hanzoe/zotero-parallel-read/releases/download/v1.5.2/Zotero-Parallel-Read-1.5.2.xpi)** · [English](README.md) · [所有版本](https://github.com/Hanzoe/zotero-parallel-read/releases)

在 Zotero 里，左边看 PDF 原文，右边读译文。点任意一侧的段落，就能找到另一侧对应的内容。直接在译文上高亮、画下划线或写评论，批注会保存到原 PDF 对应的位置。

![Zotero 左侧英文 PDF 与右侧中文译文，同一句话在两边显示相同的黄色高亮和蓝色下划线](docs/images/zh-reading.png)

*图中的黄色高亮和蓝色下划线各对应一条 Zotero 批注。截图使用示例 PDF 和预先准备的中文译文。*

## 安装插件

1. **[下载双语阅读 XPI](https://github.com/Hanzoe/zotero-parallel-read/releases/download/v1.5.2/Zotero-Parallel-Read-1.5.2.xpi)**，保留文件原样，无需解压。如果从 Releases 页面下载，请在 **Assets** 下选择以 `.xpi` 结尾的文件。标为 Source code 的压缩包供开发者使用。
2. 打开 **Zotero 10 → 工具 → 插件**，点右上角齿轮，选择 **从文件安装插件…**，选中刚下载的 XPI。也可以[直接把 XPI 拖进插件窗口](https://www.zotero.org/support/plugins)。
3. **想免配 API Key 翻译新论文**，请另行[下载 Ethereal Style](https://github.com/MuiseDestiny/zotero-style/releases/latest)，用同样的方法安装并启用。如果当前条目下已有下载到本机的 Style 译文，可以直接阅读。

在 Zotero 主窗口的标签页打开 PDF。看到顶部的 **双语** 按钮或右边的 **译** 图标，就可以使用了。安装前已打开的 PDF 如果没有按钮，关闭该标签页再打开即可。

已测试 Zotero 10.0.10 和 Ethereal Style 6.1.7。双语阅读需手动更新，下载新版 XPI 后按相同步骤安装即可。Zotero 设置为中文时，插件显示简体中文，其他语言环境下显示英文。

## 第一次翻译论文

点 **双语**。如果已有译文，右栏会直接显示。没有译文时，先看右栏底部的提示。

> **启用前请确认论文允许外发。** Style 会把 PDF 上传到 MinerU 解析，再将正文交给配置的翻译服务。Style 默认使用微软翻译，无需个人 API Key。

<img src="docs/images/zh-enable.png" width="452" alt="首次使用时，右栏底部显示上传说明和启用并翻译按钮">

点 **启用并翻译**，在右栏查看排队、解析和翻译进度。完成后，Style 会在 Zotero 条目下保存 HTML 译文附件，以后可以直接打开。

- **下一篇论文**打开后，点一次 **双语**，没有译文时就会开始翻译。单纯打开 PDF 或切换标签页不会发起翻译。
- **关闭自动翻译**时，进入 **设置**，取消勾选 **点击「双语」自动调用 Style**。关闭双语栏不会取消已经开始的任务。

## 对照阅读

| 想做什么 | 怎么操作 |
| --- | --- |
| 找到对应段落 | 点原文或译文段落，另一侧会临时标出对应位置。切换段落后，临时标记随之移动。 |
| 分别滚动两边 | 关闭 **联动**，两边可以独立滚动。点段落仍可相互定位。 |
| 核对原句 | 点 **原文**，每段译文上方会显示原句。点 **A− / A+** 调整字号，拖动分隔条调整栏宽。 |
| 放大图表 | 点图表卡片上的 **放大**，按 **Esc** 返回。 |
| 写笔记 | 点 **笔记** 切回 Zotero 原生编辑器。点右侧 **译** 回到译文。 |

## 高亮、下划线与评论

**在原文上标注**，照常使用 Zotero 的高亮或下划线。右栏会用相同颜色标出对应译句。以前做过的批注也会自动匹配。

**在译文上标注**，先在同一段内拖选文字，核对弹窗里的原句。如果只想做标记，选 **高亮** 或 **下划线**，再点颜色就会保存。如果还想写评论，先点 **添加评论**，再选颜色。

| 1. 核对原句，点「添加评论」 | 2. 选颜色，写下想法并保存 |
| :---: | :---: |
| <img src="docs/images/zh-select.png" width="239" alt="选中译文后的菜单，包含八种颜色、高亮、下划线、英文原句和添加评论按钮"> | <img src="docs/images/zh-comment.png" width="298" alt="评论框上方保留所选中文摘录，已选择蓝色下划线，下方有保存评论按钮"> |

点 **保存评论**，或按 **⌘ + Enter**（macOS）或 **Ctrl + Enter**（Windows、Linux）。Zotero 批注的摘录保留原句，评论里先显示选中的译文，再显示你写的内容。只选中几个字时，原文可能会标出整句。

点击已有的译文标记，可以编辑评论、换色或切换标注类型。清空自己写的评论再保存，会保留标记和仍能识别的中文摘录。点 **删除原文批注** 会同时移除两边的标记。

## 常见问题

| 遇到的问题 | 处理方法 |
| --- | --- |
| 找不到 Style 全文翻译命令 | 在 **工具 → 插件** 确认已启用 Ethereal Style。在主窗口的 PDF 标签页操作，一次翻译一篇。 |
| 已经翻译过，右栏却没有译文 | 检查同一条目下的 Style HTML 附件是否已下载到本机。无法定位的段落可以在右栏末尾查看。 |
| 部分页面、图表注或附录缺失 | Style 6.1.7 可能跳过图表注，或在参考文献标题处停止。已匹配的页面也可能缺段。插件不会为补齐缺页自动重新上传论文。 |
| 选中译文却无法标注 | 在有编辑权限的 PDF 里，试选一条内容独特的完整句子。扫描页、重复文字、公式和跨页段落可能无法准确匹配。 |

<details>
<summary>图表和公式如何显示</summary>

滚动到相应页面时，插件会根据带编号的图注和表注估计裁切范围。图注在下、表注在上的版式效果较好。扫描件、跨页表格和特殊排版可能裁切不准。图表内部的文字保留原貌。Style 附件中受支持的 MathML 公式会保留排版，纯 TeX 源码和扫描公式无法自动排版。

</details>

<details>
<summary>可选的豆包翻译、隐私与本地缓存</summary>

打开 **设置 → 其他翻译选项 · 豆包**，填写火山方舟的模型或接入点 ID 和 [API Key](https://console.volcengine.com/ark/region:ark+cn-beijing/apiKey)。点 **保存**，然后选择 **豆包翻译本页** 或 **豆包翻译全文**。此选项翻译成简体中文，可能按量收费。豆包浏览器的登录状态不能代替 API Key。密钥默认只在本次运行期间保留，也可以选择存入 Zotero 登录管理器。

确认后，插件会将提取的页面文字或缺少译文的图表注发送至火山方舟北京区域接口。豆包模式不会发送 PDF 文件、图像或 Zotero 笔记。全文翻译可以从已保存的页面继续。清除页面译文会保留单独的图表注缓存。

Style 译文附件和原生批注可能随 Zotero 同步。Zotero 配置目录下的 `parallel-read` 文件夹以明文保存本地缓存，`.ink.json` 记录译文选区位置。换设备或更换译文后，标记可能无法精确还原。若需清除全部本地缓存，请退出 Zotero 后移走该文件夹。

</details>

<details>
<summary>从源码打包 XPI</summary>

安装 `zip` 后，在仓库根目录运行以下命令。

```sh
zip -X Zotero-Parallel-Read-1.5.2.xpi bootstrap.js manifest.json _locales/en/messages.json _locales/zh_CN/messages.json
```

插件依赖 Zotero 10 阅读器和 Style 的内部接口，升级后兼容性可能变化。界面翻译在 `bootstrap.js` 中，插件信息翻译在 `_locales/` 中。

</details>
