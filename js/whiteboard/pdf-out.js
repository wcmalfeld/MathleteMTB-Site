// The whiteboard as a PDF (PRD §9 Exporting: "Download the complete session as a PDF").
// Each whiteboard page becomes one PDF page showing that page's picture (a JPEG,
// drawn by workspace.js on its paper), sized to the picture: the longer side is
// 11 inches, so it prints cleanly on Letter or A4. No library: a PDF of images is
// small enough to write directly. No DOM: unit-tested by scripts/test-whiteboard.mjs.
//
// makePdf([{ jpeg: Uint8Array, width, height }], { title }) -> Uint8Array

const enc = new TextEncoder();
const LONG_SIDE = 792;                         // points (11 in)

// Text for the document's title: UTF-16 in hex, so any name is safe.
function pdfText(s) {
  let h = 'FEFF';
  for (const ch of String(s || '').slice(0, 200)) {
    const c = ch.codePointAt(0);
    if (c > 0xffff) { const v = c - 0x10000; h += (0xd800 + (v >> 10)).toString(16).padStart(4, '0') + (0xdc00 + (v & 0x3ff)).toString(16).padStart(4, '0'); }
    else h += c.toString(16).padStart(4, '0');
  }
  return '<' + h.toUpperCase() + '>';
}
const num = x => (Math.round(x * 100) / 100).toString();
function pdfDate(d) {
  const p = n => String(n).padStart(2, '0');
  return `(D:${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}Z)`;
}

export function pageSize(width, height) {
  const k = LONG_SIDE / Math.max(width, height, 1);
  return { w: Math.max(1, width * k), h: Math.max(1, height * k) };
}

export function makePdf(images, { title = 'Whiteboard', date = new Date() } = {}) {
  if (!images || !images.length) throw new Error('makePdf needs at least one page');
  const chunks = [], offsets = [];
  let length = 0;
  const put = x => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); length += b.length; };
  const obj = (n, body) => { offsets[n] = length; put(`${n} 0 obj\n`); for (const part of [].concat(body)) put(part); put('\nendobj\n'); };

  put('%PDF-1.4\n');
  put(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));     // marks the file as binary
  const n = images.length;
  // Objects: 1 catalog, 2 page tree, 3 info, then per page: page, contents, image.
  const pageObj = i => 4 + i * 3;
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, `<< /Type /Pages /Kids [${images.map((_, i) => pageObj(i) + ' 0 R').join(' ')}] /Count ${n} >>`);
  obj(3, `<< /Title ${pdfText(title)} /Producer (Mathlete whiteboard) /CreationDate ${pdfDate(date)} >>`);
  images.forEach((im, i) => {
    if (!(im.jpeg instanceof Uint8Array) || im.jpeg[0] !== 0xff || im.jpeg[1] !== 0xd8) throw new Error('page ' + (i + 1) + ' is not a JPEG');
    const { w, h } = pageSize(im.width, im.height);
    const p = pageObj(i), c = p + 1, img = p + 2;
    const draw = `q ${num(w)} 0 0 ${num(h)} 0 0 cm /Im0 Do Q`;
    obj(p, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${num(w)} ${num(h)}] /Resources << /XObject << /Im0 ${img} 0 R >> >> /Contents ${c} 0 R >>`);
    obj(c, [`<< /Length ${enc.encode(draw).length} >>\nstream\n`, draw, '\nendstream']);
    obj(img, [`<< /Type /XObject /Subtype /Image /Width ${Math.round(im.width)} /Height ${Math.round(im.height)} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.jpeg.length} >>\nstream\n`, im.jpeg, '\nendstream']);
  });
  const count = 4 + n * 3;
  const xref = length;
  put(`xref\n0 ${count}\n0000000000 65535 f \n`);
  for (let i = 1; i < count; i++) put(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
  put(`trailer\n<< /Size ${count} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xref}\n%%EOF\n`);

  const out = new Uint8Array(length);
  let at = 0;
  for (const b of chunks) { out.set(b, at); at += b.length; }
  return out;
}
