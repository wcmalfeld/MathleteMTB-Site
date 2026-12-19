// Reads and cleans a JPEG or PNG before it's uploaded (no DOM, no network).
//
// The upload form first redraws every photo on a canvas (upload.js), which keeps
// only the pixels. These functions then make sure, byte by byte, that nothing else
// is left: a phone's EXIF (the place it was taken, the phone's model, the time), XMP,
// IPTC/Photoshop data, comments, and embedded thumbnails. The picture itself, and the
// colour profile that keeps its colours right, stay.

const ascii = (b, o, n) => String.fromCharCode(...b.subarray(o, o + n));

// 'jpeg', 'png', 'webp' or null, from the file's first bytes (not its name).
export function sniff(b) {
  if (b.length >= 3 && b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return 'jpeg';
  if (b.length >= 8 && b[0] === 0x89 && ascii(b, 1, 3) === 'PNG' && b[4] === 0x0D && b[5] === 0x0A) return 'png';
  if (b.length >= 12 && ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 4) === 'WEBP') return 'webp';
  return null;
}

// JPEG: the marker segments before the picture data. APP0 (JFIF), the ICC colour profile
// (APP2 "ICC_PROFILE") and APP14 (Adobe colour transform) are kept; every other APPn
// (EXIF, XMP, MPF thumbnails, IPTC, …) and every comment goes.
export function stripJpeg(b) {
  if (sniff(b) !== 'jpeg') throw new Error('not-a-photo');
  const keep = [b.subarray(0, 2)];
  let at = 2, removed = 0;
  while (at < b.length) {
    if (b[at] !== 0xFF) throw new Error('damaged');
    const m = b[at + 1];
    if (m === 0xFF) { at += 1; continue; }                                         // fill byte
    if (m === 0xD9 || (m >= 0xD0 && m <= 0xD7) || m === 0x01) { keep.push(b.subarray(at, at + 2)); at += 2; continue; }
    if (at + 4 > b.length) throw new Error('damaged');
    const len = (b[at + 2] << 8) | b[at + 3], end = at + 2 + len;
    if (len < 2 || end > b.length) throw new Error('damaged');
    if (m === 0xDA) { keep.push(b.subarray(at)); at = b.length; break; }          // start of scan: the rest is picture
    const app = m >= 0xE0 && m <= 0xEF, body = ascii(b, at + 4, Math.min(12, len - 2));
    const ok = !app ? m !== 0xFE : m === 0xE0 ? body.startsWith('JFIF') : m === 0xE2 ? body.startsWith('ICC_PROFILE') : m === 0xEE;
    if (ok) keep.push(b.subarray(at, end)); else removed += 1;
    at = end;
  }
  const out = new Uint8Array(keep.reduce((n, x) => n + x.length, 0));
  keep.reduce((o, x) => { out.set(x, o); return o + x.length; }, 0);
  return { bytes: out, removed };
}

// PNG: chunks of text (tEXt, zTXt, iTXt), EXIF (eXIf) and the time (tIME) go. Every
// chunk is copied whole, so each kept chunk's checksum stays right.
const PNG_DROP = ['tEXt', 'zTXt', 'iTXt', 'eXIf', 'tIME'];
export function stripPng(b) {
  if (sniff(b) !== 'png') throw new Error('not-a-photo');
  const keep = [b.subarray(0, 8)];
  let at = 8, removed = 0;
  while (at < b.length) {
    if (at + 12 > b.length) throw new Error('damaged');
    const len = ((b[at] << 24) | (b[at + 1] << 16) | (b[at + 2] << 8) | b[at + 3]) >>> 0, type = ascii(b, at + 4, 4), end = at + 12 + len;
    if (end > b.length) throw new Error('damaged');
    if (PNG_DROP.includes(type)) removed += 1; else keep.push(b.subarray(at, end));
    at = end;
    if (type === 'IEND') break;
  }
  const out = new Uint8Array(keep.reduce((n, x) => n + x.length, 0));
  keep.reduce((o, x) => { out.set(x, o); return o + x.length; }, 0);
  return { bytes: out, removed };
}

export const strip = b => (sniff(b) === 'png' ? stripPng(b) : stripJpeg(b));

// A last look before an upload: true if anything that could carry a place or a person's
// details is still in the file (cleaning it again would remove something).
export const hasMetadata = b => strip(b).removed > 0;
