// Whiteboard files (PRD §6 Document Upload; Phase 3 of product-specs/whiteboardPlan.md):
// PDF worksheets, photos of handwritten work, images and diagrams.
//
// Files are kept in the private Storage bucket 'whiteboard-files' at
// '<board id>/<file id>.<pdf|png|jpg>', listed in whiteboard_files
// (supabase/whiteboard.sql, part 4). The database decides who can read and add
// them (the same people as the board's pages). Files are downloaded with the
// member's own sign-in, never through a public link.
//
// On the board, an image is a drawing-engine image element whose fileId is the
// file's element_file_id. A PDF is kept as uploaded (kind 'document'), and each of
// its pages is also kept as an image (kind 'document-page') that sits, locked,
// under that whiteboard page's drawing, so annotations stay separate from it.
//
// No DOM here (uploads.js turns files into images): unit-tested by scripts/test-whiteboard.mjs.

export const BUCKET = 'whiteboard-files';
export const LIMITS = { bytes: 15 * 1024 * 1024, pdfPages: 30, imageSide: 2400, boardFiles: 200 };
export const TYPES = { 'application/pdf': 'pdf', 'image/png': 'png', 'image/jpeg': 'jpg' };

// What a file really is, from its first bytes (a file's name and the type the
// browser reports can both be wrong). null: not a PDF, PNG or JPEG.
export function sniff(bytes) {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  const starts = sig => sig.every((x, i) => b[i] === x);
  if (starts([0x25, 0x50, 0x44, 0x46, 0x2d])) return 'application/pdf';                    // %PDF-
  if (starts([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return 'image/png';
  if (starts([0xff, 0xd8, 0xff])) return 'image/jpeg';
  return null;
}

const hex = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(x => x.toString(16).padStart(2, '0')).join(''); };
export const fileUuid = () => (crypto.randomUUID ? crypto.randomUUID()
  : [hex(4), hex(2), '4' + hex(2).slice(1), ((parseInt(hex(1), 16) & 3) | 8).toString(16) + hex(2).slice(1), hex(6)].join('-'));
// The drawing engine's id for an image (what its image elements point to).
export const elementFileId = () => hex(20);

// A file name fit to show and store: no folders, no control characters, at most 200 characters.
export function safeName(name, fallback = 'file') {
  const s = String(name || '').split(/[\\/]/).pop().replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim();
  return (s || fallback).slice(0, 200);
}

// Bytes -> data: URL, without the DOM (so it also runs in Node for the tests).
export async function toDataURL(blob, type) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return `data:${type || blob.type || 'application/octet-stream'};base64,${btoa(bin)}`;
}

const must = ({ data, error }) => { if (error) throw new Error(error.message || 'file request failed'); return data; };

// The files of one board.
export function fileStore({ sb, sessionId }) {
  if (!sb || !sessionId) throw new Error('fileStore needs a board');
  const bucket = () => sb.storage.from(BUCKET);
  const COLS = 'id,session_id,page_id,uploaded_by,kind,file_name,file_type,byte_size,storage_path,element_file_id,parent_id,page_number,created_at';
  return {
    sessionId,
    // Store a file and list it. Returns its row.
    async put({ blob, type, kind, name, pageId = null, elementFileId: efid = null, parentId = null, pageNumber = null }) {
      if (!TYPES[type]) throw new Error('Only PDF, PNG and JPEG files can be added.');
      if (!blob || !blob.size) throw new Error('That file is empty.');
      if (blob.size > LIMITS.bytes) throw new Error('That file is over 15 MB.');
      const id = fileUuid(), path = `${sessionId}/${id}.${TYPES[type]}`;
      must(await bucket().upload(path, blob, { contentType: type, upsert: false, cacheControl: '3600' }));
      const row = { id, session_id: sessionId, page_id: pageId, kind, file_name: safeName(name), file_type: type, byte_size: blob.size, storage_path: path, element_file_id: efid, parent_id: parentId, page_number: pageNumber };
      try { must(await sb.from('whiteboard_files').insert(row)); }
      catch (e) { try { await bucket().remove([path]); } catch (x) { /* the lead can tidy it later */ } throw e; }
      return row;
    },
    async list() {
      return must(await sb.from('whiteboard_files').select(COLS).eq('session_id', sessionId).order('created_at', { ascending: true })) || [];
    },
    async download(row) { return must(await bucket().download(row.storage_path)); },
    // The images for these drawing-engine file ids: [{ id, dataURL, mimeType, created }] (ids it can't find are left out).
    async images(ids) {
      const want = [...new Set(ids || [])].filter(Boolean);
      if (!want.length) return [];
      const rows = must(await sb.from('whiteboard_files').select(COLS).eq('session_id', sessionId).in('element_file_id', want)) || [];
      const out = [];
      for (const r of rows) {
        const blob = await this.download(r);
        out.push({ id: r.element_file_id, dataURL: await toDataURL(blob, r.file_type), mimeType: r.file_type, created: Date.parse(r.created_at) || Date.now() });
      }
      return out;
    },
    // Copy every file of this board to another board (when a student copies a session to their own board).
    // The drawing keeps pointing at the same element ids, so nothing in the pages changes.
    async copyTo(targetId) {
      const rows = await this.list();
      const ids = new Map(rows.map(r => [r.id, fileUuid()]));
      const order = [...rows.filter(r => !r.parent_id), ...rows.filter(r => r.parent_id)];   // a PDF before its pages
      for (const r of order) {
        const id = ids.get(r.id), path = `${targetId}/${id}.${TYPES[r.file_type]}`;
        must(await bucket().copy(r.storage_path, path));
        must(await sb.from('whiteboard_files').insert({ id, session_id: targetId, page_id: r.page_id, kind: r.kind, file_name: r.file_name, file_type: r.file_type, byte_size: r.byte_size,
          storage_path: path, element_file_id: r.element_file_id, parent_id: r.parent_id ? ids.get(r.parent_id) || null : null, page_number: r.page_number }));
      }
      return rows.length;
    }
  };
}

// The image ids a set of pages needs (live elements only).
export function imageIds(pages) {
  const ids = new Set();
  for (const p of pages || []) for (const e of (p.canvas_state && p.canvas_state.elements) || p.elements || []) if (e && e.type === 'image' && e.fileId && !e.isDeleted) ids.add(e.fileId);
  return [...ids];
}
