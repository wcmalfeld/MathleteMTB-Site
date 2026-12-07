// Live whiteboard: one page of the drawing engine bound to a shared Y.Map (Yjs).
// Proven in the Phase 0 spike (product-specs/whiteboardPlan.md §6a):
// - each element is one entry in the map, keyed by its id, so two people changing
//   different things never collide; for the same element the higher version wins,
//   merged with the engine's own reconcileElements (without it, versions ping-pong);
// - remote changes are applied without entering the local undo history, so each
//   person's undo only touches their own work.
// Added for Phase 2:
// - who drew it: the shared copy of each element carries customData.by (the first
//   person to write it) and customData.last (the last person to change it);
// - guard(changes, origin): the tutor's browser can refuse a change (protected work,
//   or someone not allowed to draw) by returning the element to write back instead;
// - repair: if the shared copy of an element ends up older than what's on screen
//   (two browsers started the same board at once), the newer one is written back;
// - decorate(el): the student's browser locks the tutor's elements on screen when
//   the tutor protects their work (a local-only change, never sent).
// No DOM. Unit-tested by scripts/test-whiteboard.mjs with a stand-in engine.

const clone = o => JSON.parse(JSON.stringify(o));

export function bindPage({ api, ymap, me, reconcileElements, CaptureUpdateAction, origin = 'local', guard = null, decorate = null }) {
  const synced = new Map();               // id -> version last written to or read from the shared map
  let applying = false;

  const show = els => (decorate ? els.map(decorate) : els);
  const write = els => ymap.doc.transact(() => { for (const e of els) ymap.set(e.id, e); }, origin);

  // Write the engine's changed elements into the shared map, marked with who drew
  // them first (by) and who changed them last (last).
  function pushLocal() {
    if (applying) return 0;
    const changed = api.getSceneElementsIncludingDeleted().filter(e => synced.get(e.id) !== e.version);
    if (!changed.length) return 0;
    let n = 0;
    ymap.doc.transact(() => {
      for (const e of changed) {
        const cur = ymap.get(e.id);
        if (cur && cur.version > e.version) { synced.set(e.id, e.version); continue; }   // someone already has a newer copy
        const by = (cur && cur.customData && cur.customData.by) || (e.customData && e.customData.by) || me;
        ymap.set(e.id, { ...clone(e), locked: decorate && cur ? !!cur.locked : !!e.locked, customData: { ...(e.customData || {}), by, last: me } });   // on-screen locks (decorate) stay on this screen
        synced.set(e.id, e.version); n++;
      }
    }, origin);
    return n;
  }

  // Apply shared elements to the engine (merged with what's on screen), outside the undo history.
  // The engine changes its elements in place, so it gets copies, never the shared map's own objects.
  function applyToScene(remote) {
    if (!remote.length) return;
    const merged = reconcileElements(api.getSceneElementsIncludingDeleted(), remote.map(clone), api.getAppState());
    const repair = [];
    for (const e of merged) {
      const shared = ymap.get(e.id);
      if (!shared || shared.version === e.version) synced.set(e.id, e.version);
      else if (shared.version < e.version && synced.get(e.id) === e.version) repair.push(clone(e));   // the shared copy went back: put ours back
    }
    applying = true;
    api.updateScene({ elements: show(merged), captureUpdate: CaptureUpdateAction.NEVER });
    applying = false;
    if (repair.length) Promise.resolve().then(() => write(repair));
  }

  function onRemote(event, tx) {
    if (tx.origin === origin) return;
    const changes = [...event.keysChanged].map(id => ({ id, oldValue: event.changes.keys.get(id) && event.changes.keys.get(id).oldValue, newValue: ymap.get(id) }));
    const writeBack = (guard && guard(changes, tx.origin)) || [];
    const fixed = new Map(writeBack.map(e => [e.id, e]));
    applyToScene(changes.map(c => fixed.get(c.id) || c.newValue).filter(Boolean));
    // Put refused changes back in the shared map once this update has finished.
    if (writeBack.length) Promise.resolve().then(() => write(writeBack));
  }

  // Show this page's shared elements (when the page opens).
  function load() {
    const els = [...ymap.values()].map(clone);
    for (const e of els) synced.set(e.id, e.version);
    applying = true;
    api.updateScene({ elements: show(els), captureUpdate: CaptureUpdateAction.NEVER });
    applying = false;
  }
  // The protection setting changed: lock or unlock the tutor's elements on this screen.
  function redecorate() {
    applying = true;
    api.updateScene({ elements: show(api.getSceneElementsIncludingDeleted().map(e => {
      const shared = ymap.get(e.id);
      return shared && shared.version === e.version ? { ...e, locked: !!shared.locked } : e;   // undo our own on-screen locks first
    })), captureUpdate: CaptureUpdateAction.NEVER });
    applying = false;
  }

  ymap.observe(onRemote);
  return { pushLocal, load, redecorate, unbind() { ymap.unobserve(onRemote); } };
}

// The tutor's referee (PRD §7): which incoming changes to refuse, and what to write back.
// changes: [{ id, oldValue, newValue }]; origin: { from } (who sent the update).
// Who made a change: the element's "last" mark, or else whoever sent it. (A catch-up
// sent by the student can carry the tutor's own changes, which are fine.)
// Refused: anything from someone not allowed to draw; with protection on, any change to an
// element the tutor drew. A refused change to an existing element is put back as it was
// (with a higher version, so it wins everywhere); a refused new element is deleted.
// This stops mistakes and casual changes; it can't stop someone who rewrites the page's code.
export function refereeChanges(changes, { origin, me, canDraw, protect, tutorIds }) {
  const out = [];
  for (const c of changes) {
    const author = (c.newValue && c.newValue.customData && c.newValue.customData.last) || (origin && origin.from);
    if (!author || author === me || tutorIds.includes(author)) continue;
    const owner = c.oldValue && c.oldValue.customData && c.oldValue.customData.by;
    const refused = !canDraw(author) || (protect && owner && tutorIds.includes(owner));
    if (!refused || !c.newValue) continue;
    const v = Math.max(c.newValue.version || 0, (c.oldValue && c.oldValue.version) || 0) + 1;
    const nonce = Math.floor(Math.random() * 2 ** 31);
    out.push(c.oldValue ? { ...c.oldValue, version: v, versionNonce: nonce } : { ...c.newValue, isDeleted: true, version: v, versionNonce: nonce });
  }
  return out;
}

// The student's screen: lock the tutor's elements while their work is protected.
export const lockFor = ({ protect, tutorIds, ymap }) => el => {
  const shared = ymap.get(el.id);
  const owner = shared && shared.customData && shared.customData.by;
  return protect && owner && tutorIds.includes(owner) && !el.locked ? { ...el, locked: true } : el;
};
