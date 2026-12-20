# Zotero Parallel Read

[中文说明](README.zh-CN.md) · [Download the XPI](https://github.com/Hanzoe/zotero-parallel-read/releases/latest)

Read translated passages in the native context pane of Zotero 10. Click a paragraph in either direction to find the matching text. The sidebar uses a narrow line to mark the selected passage. The PDF overlay is temporary. Zotero keeps control of notes, highlights and underlines.

## Install and use

Download the `.xpi` file from [Releases](https://github.com/Hanzoe/zotero-parallel-read/releases/latest). In Zotero 10, open **Tools → Plugins**, click the gear and choose **Install Plugin From File**. Select the downloaded XPI. Install updates the same way. Open a PDF tab and click **Bilingual** or the translation button below Notes on the right. Click Notes to return to the native editor. Turn Sync off for independent scrolling. This choice is saved for future sessions. Click Original to display source passages above translations.

## Translate new PDFs with Style

Enable Ethereal Style separately. This integration uses its internal full-text command, tested with Style 6.1.7 and Zotero 10.0.10. No API key is required with Style's default services. In a PDF tab in the main window, click Bilingual and read the disclosure before choosing Enable and translate. You can toggle automatic translation in Settings. The switch takes effect immediately for subsequent clicks.

Once enabled, clicking Bilingual or its sidebar shortcut for a PDF without a translation starts Style. Opening a PDF or switching tabs alone does not start a new job. Style uploads the PDF to MinerU and sends text to its translation service (Microsoft by default, potentially a different service if configured). Use only documents you have permission to share. External queues, limits and service availability apply. Closing the pane does not cancel a running Style job. Run one job at a time.

Style saves an HTML snapshot in your library, which may sync with Zotero. Its new tab may briefly appear before the plugin returns to the original PDF. Existing translations are reused. If an attachment is unavailable locally, download it before retrying. Partial coverage does not trigger another upload. Style 6.1.7 can omit captions and appendices after a References heading. A matched page may contain untranslated passages.

The UI follows Zotero's locale. Chinese uses Simplified Chinese and other locales fall back to English. Optional Doubao translation targets Simplified Chinese.

The reading panel is anchored to the right edge and ignores width changes of up to 6 CSS pixels to keep line breaks stable. Drag the divider farther or use the font controls to reflow text.

### Annotating translated text

New and existing Zotero highlights and underlines on the PDF automatically mark the aligned translated sentences in the same color. Short selections may match a whole sentence. When a phrase occurs repeatedly, the reader uses PDF coordinates to disambiguate it. Displaying a match creates no additional annotation and leaves the original comment untouched. Underlines follow text wrapping, with separate lines for overlapping colors.

To start from the translation, select text within one translated paragraph. Check the English sentence preview, choose Highlight or Underline and pick one of the eight colors. Zotero stores the corresponding PDF sentence as a native annotation with your exact selection in the comment. Click the translated mark to change its color or type or delete the linked annotation. Changes to color and deletion in Zotero also update the translation. Shared-library annotations may sync.

To comment, select text in a single translated paragraph and click **Add comment** before choosing a color. Choose the annotation type and color, enter your comment, then save or press Command/Ctrl + Enter. Both panes share one Zotero annotation. The comment field contains the selected translation, a blank line and your comment.

Click an existing translated mark to add or edit a comment, including on matched, editable PDF highlights and underlines. Clear the text and save to remove your comment while keeping the mark and any recognized translated excerpt. If you changed the excerpt in Zotero, the editor may show the entire field. Cancel discards your draft. Save before closing the reader. If Zotero reports a conflicting edit, copy your draft before canceling and reopening the editor.

The palette uses Zotero’s annotation callbacks and selection mode. Sentence alignment is approximate. Ambiguous matches, scanned pages, equations and some cross-page passages may be unavailable. The local .ink.json index under parallel-read in the Zotero profile tracks offsets and paragraph fingerprints. The native annotation survives changes to translations or devices, but the local mark may not. No translation service is called to create an annotation.

Continuous scrolling estimates reading progress within each page. Click mapping uses normalized text and PDF character rectangles. Ambiguous captions, equations, scans and cross-page passages may have partial or missing matches. Standalone reader windows without a native context pane use an embedded panel.

## Figures, tables and equations

Crops appear as the reader approaches each page. The plugin estimates bounds above numbered figure captions and below numbered table captions. Scans, unconventional layouts and tables spanning multiple pages may be missed or cropped incorrectly. Click a card or the matching region in the PDF for temporary highlighting. Use Enlarge to inspect details and Escape to return.

The optional Doubao captions button checks for missing Chinese captions throughout the PDF. After confirmation, caption text is sent to Ark for translation, with possible usage fees. Images stay local. Results are saved separately in a per-attachment .json.captions file in the parallel-read cache. Clearing page translations preserves this file. Original toggles the source captions.

Style snapshots containing MathML are displayed with native inline and block equations. Only the supported presentation elements are rebuilt. The plugin skips embedded TeX annotations, scripts and external resources. Plain TeX or scanned equations are not typeset.

## Optional Doubao service and local storage

A confirmed Doubao translation job sends extracted text from the requested pages to the Volcengine Ark chat completions API in Beijing. Fees may apply. Check document permissions before use. Doubao mode does not send the PDF file or Zotero notes. Enter your own model ID and API key in Settings. Keys are session-only by default, with optional storage in Zotero's login manager. The local parallel-read folder in the Zotero profile contains plain-text cache files with original and translated text. Remove cached translations from Settings. To discard all local caches, move the folder out of the profile after quitting Zotero.

## Build from source

Run this command from the repository root with `zip` installed.

```sh
zip -X Zotero-Parallel-Read-1.5.2.xpi bootstrap.js manifest.json _locales/en/messages.json _locales/zh_CN/messages.json
```

This version uses internal Zotero 10 reader APIs. Updates to Zotero or Style may affect compatibility. UI translations live in `bootstrap.js` and add-on metadata translations in `_locales/`. The reserved `.invalid` update address disables automatic plug-in updates.
