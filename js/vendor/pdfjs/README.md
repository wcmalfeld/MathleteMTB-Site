# pdf.js (vendored)

Copied by `scripts/build-pdfjs-vendor.mjs`. Don't edit these files: change the script and run it again.

| Package | Version | Licence |
|---|---|---|
| pdfjs-dist (Mozilla pdf.js) | 6.5.438 | Apache-2.0 (`LICENSE`) |

- `pdf.min.mjs` and `pdf.worker.min.mjs`: pdf.js's "legacy" build, which also runs in older browsers. The whiteboard loads them only when someone uploads a PDF, and turns each page into an image (js/whiteboard/uploads.js). It opens PDFs with `isEvalSupported: false`, so a PDF can't run code.
- Not included: pdf.js's standard fonts (some are GPL-licensed). For a PDF that doesn't embed its fonts, the browser's own fonts are used.
- Not included: the character maps for Chinese, Japanese and Korean PDFs (about 1.5 MB). Such a PDF's text may show as boxes.
