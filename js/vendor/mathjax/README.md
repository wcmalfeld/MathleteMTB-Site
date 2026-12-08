# MathJax (vendored)

Copied by `scripts/build-mathjax-vendor.mjs`. Don't edit these files: change the script and run it again.

| Package | Version | Licence |
|---|---|---|
| mathjax | 3.2.2 | Apache-2.0 (`LICENSE`) |

- `tex-svg-full.js`: LaTeX in, SVG out, with every TeX extension built in (so nothing else is fetched). The whiteboard loads it only when someone opens the equation editor or a board with an equation on it (js/whiteboard/equation-ui.js), and turns each equation into an SVG picture. SVG draws letters as shapes, so no fonts are needed.
- The whiteboard switches off the TeX extensions that load files or make links (require, autoload, html).
