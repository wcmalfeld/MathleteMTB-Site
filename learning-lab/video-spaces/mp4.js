// Reads and cleans an MP4 or MOV file before it's uploaded (no DOM, no network).
//
// scrub(bytes) finds the video's codec and blanks what a phone writes into the
// file besides the picture and sound: the place it was filmed, the phone's model,
// and any metadata tracks (a GoPro's GPS log is one), with their samples. Those boxes
// are renamed `free` and filled with zeros, so every other byte stays where it was and
// the video plays unchanged.

const type4 = (b, o) => String.fromCharCode(b[o], b[o + 1], b[o + 2], b[o + 3]);
const u32 = (b, o) => ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;

// The boxes directly inside [start, end): { type, at, body, end }. Throws when they don't add up.
export function boxes(b, start = 0, end = b.length) {
  const out = [];
  let at = start;
  while (at < end) {
    if (end - at < 8) { if (out.length) break; throw new Error('not-a-video'); }   // QuickTime may end a list with 4 zero bytes
    let size = u32(b, at), head = 8;
    if (size === 1) { if (end - at < 16) throw new Error('not-a-video'); size = u32(b, at + 8) * 4294967296 + u32(b, at + 12); head = 16; }
    else if (size === 0) { if (end !== b.length) break; size = end - at; }
    if (size < head || at + size > end) throw new Error('damaged');
    out.push({ type: type4(b, at + 4), at, body: at + head, end: at + size });
    at += size;
  }
  return out;
}
const child = (b, box, ...path) => path.reduce((x, t) => (x ? boxes(b, x.body, x.end).find(k => k.type === t) : null), box);

function blank(b, box) {
  b[box.at + 4] = 0x66; b[box.at + 5] = 0x72; b[box.at + 6] = 0x65; b[box.at + 7] = 0x65;   // 'free'
  b.fill(0, box.body, box.end);
}

// Zeroes a track's samples, which sit in the file's media data, not in the track's own box.
function blankSamples(b, trak) {
  const stbl = child(b, trak, 'mdia', 'minf', 'stbl'); if (!stbl) return;
  const t = Object.fromEntries(boxes(b, stbl.body, stbl.end).map(x => [x.type, x])), off = t.stco || t.co64;
  if (!off || !t.stsc || !t.stsz) return;
  const wide = !t.stco, chunks = u32(b, off.body + 4), runs = u32(b, t.stsc.body + 4), same = u32(b, t.stsz.body + 4), samples = u32(b, t.stsz.body + 8);
  const run = i => ({ first: u32(b, t.stsc.body + 8 + i * 12), per: u32(b, t.stsc.body + 12 + i * 12) });
  let s = 0;
  for (let c = 1, r = 0; c <= chunks; c++) {
    while (r + 1 < runs && run(r + 1).first <= c) r += 1;
    const o = off.body + 8 + (c - 1) * (wide ? 8 : 4), from = wide ? u32(b, o) * 4294967296 + u32(b, o + 4) : u32(b, o);
    let size = 0;
    for (let k = 0; k < run(r).per && s < samples; k++, s++) size += same || u32(b, t.stsz.body + 12 + s * 4);
    b.fill(0, Math.min(from, b.length), Math.min(from + size, b.length));
  }
}

const H264 = ['avc1', 'avc3'];

// Cleans `b` (a Uint8Array) in place. Returns { codec, h264, removed }. Throws 'not-a-video',
// 'damaged' or 'no-picture' when the file can't be used.
export function scrub(b) {
  const top = boxes(b), moov = top.find(x => x.type === 'moov');
  if (!moov) throw new Error('not-a-video');
  let codec = null, removed = 0;
  const drop = x => { blank(b, x); removed += 1; };
  for (const x of top) if (x.type === 'uuid' || x.type === 'meta' || x.type === 'udta') drop(x);
  for (const x of boxes(b, moov.body, moov.end)) {
    if (x.type === 'udta' || x.type === 'meta' || x.type === 'uuid') { drop(x); continue; }
    if (x.type !== 'trak') continue;
    const hdlr = child(b, x, 'mdia', 'hdlr'), kind = hdlr ? type4(b, hdlr.body + 8) : '';
    if (kind === 'vide' && !codec) {
      const stsd = child(b, x, 'mdia', 'minf', 'stbl', 'stsd');
      if (stsd && stsd.end - stsd.body >= 16) codec = type4(b, stsd.body + 12);
    }
    if (kind !== 'vide' && kind !== 'soun') { blankSamples(b, x); drop(x); continue; }   // timed metadata, timecode: nothing a student sees or hears
    for (const y of boxes(b, x.body, x.end)) if (y.type === 'udta' || y.type === 'meta' || y.type === 'uuid') drop(y);
  }
  if (!codec) throw new Error('no-picture');
  return { codec, h264: H264.includes(codec), removed };
}
