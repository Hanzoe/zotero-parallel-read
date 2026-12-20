# Zotero Parallel Read

**[Download v1.5.2 for Zotero 10 (.xpi)](https://github.com/Hanzoe/zotero-parallel-read/releases/download/v1.5.2/Zotero-Parallel-Read-1.5.2.xpi)** · [简体中文](README.zh-CN.md) · [All releases](https://github.com/Hanzoe/zotero-parallel-read/releases)

Read a PDF alongside its translation in Zotero’s right sidebar. Click a passage in either pane to find its counterpart. Highlight a sentence or write a comment in the translation, and Zotero saves it as an annotation linked to the original PDF.

![Zotero showing an English PDF and a Chinese translation with the same yellow highlight and blue underline in both panes](docs/images/en-reading.png)

*The yellow highlight and blue underline each represent one Zotero annotation. These screenshots use a sample PDF and a prepared Chinese translation.*

## Install

1. **[Download the XPI](https://github.com/Hanzoe/zotero-parallel-read/releases/download/v1.5.2/Zotero-Parallel-Read-1.5.2.xpi)** and keep the file intact. If you use the Releases page, choose the file ending in `.xpi` under **Assets**. The source archives are for developers.
2. In **Zotero 10**, open **Tools → Plugins**. Click the gear in the upper right, choose **Install Plugin From File…**, and select the XPI. You can also [drag the XPI into the Plugins window](https://www.zotero.org/support/plugins).
3. **To translate new PDFs without an API key**, [download Ethereal Style separately](https://github.com/MuiseDestiny/zotero-style/releases/latest) and install its XPI the same way. If your item already has a downloaded Style translation, you can read it directly.

Open a PDF in a tab in Zotero’s main window. Look for **Bilingual** in the PDF toolbar or **A文** on the right. If the tab was open during installation, close and reopen that tab.

Tested with Zotero 10.0.10 and Ethereal Style 6.1.7. Install future Parallel Read releases manually using the same steps. Chinese Zotero installations use Simplified Chinese controls. Other locales use English.

## Translate your first PDF

Click **Bilingual**. If a translation is available, it appears in the sidebar. Otherwise, review the notice at the bottom of the sidebar.

> **Before you enable translation**, check that you have permission to share the document. Style uploads the PDF to MinerU for parsing and sends the text to its configured translation service. Style’s default setup uses Microsoft translation without a personal API key.

<img src="docs/images/en-enable.png" width="452" alt="First-use notice explaining the upload, with the Enable and translate button below it">

Click **Enable and translate** to start. Follow progress in the sidebar. Style saves the result as an HTML attachment in Zotero, so you can reopen it later.

- **For the next paper**, click **Bilingual** to start translation if none exists. Opening a PDF or switching tabs alone does not start a job.
- **To turn this off**, open **Settings** and clear **Run Style when I click Bilingual**. Closing the sidebar leaves an active job running.

## Read side by side

| To do this | In the reader |
| --- | --- |
| Find the corresponding passage | Click a paragraph in either pane. The temporary marker disappears when you move on. |
| Compare distant passages | Turn **Sync** off to scroll independently. Click a paragraph to jump across even with Sync off. |
| Check the wording | Click **Original** to show the source above each translation. Use **A− / A+** or drag the divider to adjust the layout. |
| Inspect a figure or table | Click **Enlarge** on its card. Press **Esc** to return. |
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
| Style command unavailable | Check that Ethereal Style is enabled under **Tools → Plugins**. Use a PDF tab in the main window and run one translation at a time. |
| A translation exists but is missing here | Download the Style HTML attachment under the same library item. Check the end of the sidebar for unmatched passages. |
| A page, caption or appendix is missing | Style 6.1.7 may skip captions or stop at References. A matched page can still be incomplete. Parallel Read does not automatically resubmit a partially translated PDF. |
| A selection cannot be matched | Try one distinct sentence in an editable PDF. Scans, repeated text, equations and page breaks can prevent reliable alignment. |

<details>
<summary>Figures, tables and equations</summary>

The reader estimates image boundaries from numbered captions as you scroll. It works best with figures above their captions and tables below theirs. Multi-page tables, scans and unusual layouts can crop poorly. Text inside images stays in its original language. Supported MathML from Style renders as equations. Plain TeX and scanned equations are not typeset.

</details>

<details>
<summary>Optional Doubao translation, privacy and local files</summary>

Open **Settings → Other translation options · Doubao** and enter your Volcengine Ark model or endpoint ID and [API key](https://console.volcengine.com/ark/region:ark+cn-beijing/apiKey). Click **Save**, then choose **Doubao page** or **Doubao document**. This option translates into Simplified Chinese and may incur charges. A Doubao browser login does not provide an API key. Keys stay in memory by default unless you opt into Zotero’s login manager.

After confirmation, Doubao receives extracted page text or missing caption text through the Ark endpoint in Beijing. The plugin does not send the PDF file, images or Zotero notes to Doubao. Page translation resumes from saved pages. Clearing page translations leaves the separate caption cache intact.

Style attachments and native annotations may sync through Zotero. The `parallel-read` folder in the Zotero profile holds local plaintext caches and a `.ink.json` index for translated selections. Changing devices or replacing a translation can affect exact positioning. To clear all local caches, quit Zotero and move that folder out of the profile.

</details>

<details>
<summary>Build the XPI from source</summary>

Run this command in the repository root with `zip` installed.

```sh
zip -X Zotero-Parallel-Read-1.5.2.xpi bootstrap.js manifest.json _locales/en/messages.json _locales/zh_CN/messages.json
```

The plugin uses internal Zotero 10 reader and Style APIs. Updates to either can affect compatibility. UI strings live in `bootstrap.js` and metadata translations in `_locales/`.

</details>
