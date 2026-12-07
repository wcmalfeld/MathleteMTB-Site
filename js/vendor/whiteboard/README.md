# Whiteboard drawing engine (vendored)

Built by `scripts/build-whiteboard-vendor.mjs`. Don't edit these files: change the script and rebuild.

| Package | Version | Licence |
|---|---|---|
| @excalidraw/excalidraw | 0.18.1 | MIT |
| react | 18.3.1 | MIT |
| react-dom | 18.3.1 | MIT |
| yjs | 13.6.33 | MIT |

- `whiteboard-vendor.js`: the entry, loaded only when someone opens the whiteboard. Its chunks are in `chunks/` (most are never loaded: languages, the diagram converter).
- `excalidraw.css`, `fonts/` (served from here through `window.EXCALIDRAW_ASSET_PATH`; the Chinese handwriting font Xiaolai is left out).
- Licences: `LICENSES.md` (every bundled package) and `whiteboard-vendor.js.LEGAL.txt`.
