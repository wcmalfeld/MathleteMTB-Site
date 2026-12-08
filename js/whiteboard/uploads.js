// Getting an uploaded file ready for the board (Phase 3), in the browser:
// - a photo or image is drawn onto a canvas and saved again: at most 2400 px on
//   its longer side, the right way up, and without its hidden details (a phone
//   photo's location, its camera). PNGs stay PNG (diagrams keep sharp lines and
//   transparency) unless they're large; photos become JPEG.
// - a PDF is opened with pdf.js (vendored in js/vendor/pdfjs/, loaded only now),
//   with scripting and eval off, and each page is drawn to a JPEG. The original
//   PDF is stored as it was (files.js).
// Storage and the rules about who may add files are in files.js and the database.

import { LIMITS } from './files.js';

const PDFJS = new URL('../vendor/pdfjs/', import.meta.url).href;
const PDF_WIDTH = 1600;                       // pixels across for a PDF page's picture

const blobOf = (canvas, type, quality) => new Promise((res, rej) => canvas.toBlob(b => (b ? res(b) : rej(new Error('Couldn’t save the picture.'))), type, quality));

async function decode(file) {
  if (globalThis.createImageBitmap) {
    try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { /* fall back to <img> */ }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = 'async';
    await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('That image couldn’t be read.')); img.src = url; });
    return img;
  } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
}

// -> { blob, type, width, height }
export async function prepareImage(file, type) {
  const src = await decode(file);
  const w0 = src.width || src.naturalWidth, h0 = src.height || src.naturalHeight;
  if (!w0 || !h0) throw new Error('That image couldn’t be read.');
  const k = Math.min(1, LIMITS.imageSide / Math.max(w0, h0));
  const width = Math.max(1, Math.round(w0 * k)), height = Math.max(1, Math.round(h0 * k));
  const c = document.createElement('canvas'); c.width = width; c.height = height;
  const ctx = c.getContext('2d');
  const keepPng = type === 'image/png';
  if (!keepPng) { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, width, height); }
  ctx.drawImage(src, 0, 0, width, height);
  if (src.close) src.close();
  let blob = keepPng ? await blobOf(c, 'image/png') : await blobOf(c, 'image/jpeg', 0.86);
  let outType = keepPng ? 'image/png' : 'image/jpeg';
  if (keepPng && blob.size > 3 * 1024 * 1024) {           // a big PNG (often a screenshot of a photo): JPEG on white instead
    const w = document.createElement('canvas'); w.width = width; w.height = height;
    const wx = w.getContext('2d'); wx.fillStyle = '#ffffff'; wx.fillRect(0, 0, width, height); wx.drawImage(c, 0, 0);
    blob = await blobOf(w, 'image/jpeg', 0.86); outType = 'image/jpeg';
  }
  return { blob, type: outType, width, height };
}

let pdfjs = null;
async function loadPdfjs() {
  if (!pdfjs) {
    pdfjs = await import('../vendor/pdfjs/pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
  }
  return pdfjs;
}

// Open a PDF: -> { pages, render(n) -> { blob, type, width, height }, close() }
export async function openPdf(bytes) {
  const lib = await loadPdfjs();
  let doc;
  try {
    doc = await lib.getDocument({ data: bytes, isEvalSupported: false, enableScripting: false, useSystemFonts: true, disableAutoFetch: true, stopAtErrors: false }).promise;
  } catch (e) {
    throw new Error(/password/i.test(e && e.name + ' ' + e.message) ? 'That PDF is password-protected, so it can’t be opened here.' : 'That PDF couldn’t be read.');
  }
  return {
    pages: doc.numPages,
    async render(n) {
      const page = await doc.getPage(n);
      const base = page.getViewport({ scale: 1 });
      const scale = Math.min(PDF_WIDTH / base.width, 4);
      const vp = page.getViewport({ scale });
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(vp.width)); c.height = Math.max(1, Math.round(vp.height));
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: ctx, viewport: vp, intent: 'display' }).promise;
      page.cleanup();
      const blob = await blobOf(c, 'image/jpeg', 0.85);
      return { blob, type: 'image/jpeg', width: c.width, height: c.height };
    },
    close() { try { doc.destroy(); } catch (e) { /* already closed */ } }
  };
}

// A canvas -> JPEG bytes (for the PDF export).
export async function jpegBytes(canvas, quality = 0.9) {
  return new Uint8Array(await (await blobOf(canvas, 'image/jpeg', quality)).arrayBuffer());
}
