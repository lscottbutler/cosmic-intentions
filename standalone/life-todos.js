/* life-todos.js — Scott 8 Dec 2026: MY TO DO LIST on the Citadel.
   Everyday to-dos not tied to a goal (groceries, errands…).
   Saved on the device straight away (localStorage ci_life_todos) and, when signed in,
   to Supabase table public.life_todos (RLS: each member sees only their own rows). */
(() => {
  if (window.ciLifeTodos) return;
  const SUPA = 'https://wbqzwbubbeorcknevips.supabase.co';
  const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndicXp3YnViYmVvcmNrbmV2aXBzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0NTM3NzMsImV4cCI6MjA5MTAyOTc3M30.mF_YGj1E2ib0mEx07lkZyjgBzdGDT7saK8wofEjcqNc';
  const LS = 'ci_life_todos';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
  let list = []; try { list = JSON.parse(localStorage.getItem(LS) || '[]') || []; } catch (e) {}
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(list)); } catch (e) {} };
  const hosts = new Set();

  /* Signed-in session: the app keeps it in IndexedDB (ci-auth-db/kv/ci-auth), localStorage as fallback. */
  const pick = v => { try { v = typeof v === 'string' ? JSON.parse(v) : v; return v?.access_token || v?.currentSession?.access_token || null; } catch (e) { return null; } };
  const idbGet = key => new Promise(res => {
    try {
      const req = indexedDB.open('ci-auth-db', 1);
      req.onupgradeneeded = () => { try { req.result.createObjectStore('kv'); } catch (e) {} };
      req.onsuccess = () => { try { const g = req.result.transaction('kv', 'readonly').objectStore('kv').get(key); g.onsuccess = () => res(g.result); g.onerror = () => res(null); } catch (e) { res(null); } };
      req.onerror = () => res(null);
    } catch (e) { res(null); }
    setTimeout(() => res(null), 2500);
  });
  async function token() { try { const t = pick(localStorage.getItem('ci-auth')); if (t) return t; } catch (e) {} return pick(await idbGet('ci-auth')); }
  /* Scott 1 Jan 2027: small signed-in REST helper for other Citadel cards (vision board). */
  window.ciSupaFetch = async (path, opts = {}) => {
    const t = await token(); if (!t) return null;
    try { const r = await fetch(SUPA + path, { method: opts.method || 'GET', headers: { apikey: ANON, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: opts.body ? JSON.stringify(opts.body) : undefined }); if (!r.ok) return null; if (r.status === 204) return true; const tx = await r.text(); return tx ? JSON.parse(tx) : true; } catch (e) { return null; }
  };
  window.ciSupaBase = SUPA;
  window.ciSupaToken = token;
  async function api(method, query, body) {
    const t = await token(); if (!t) return null;
    try {
      const r = await fetch(SUPA + '/rest/v1/life_todos' + query, { method, headers: { apikey: ANON, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: body ? JSON.stringify(body) : undefined });
      if (!r.ok) return null;
      return method === 'GET' ? r.json() : true;
    } catch (e) { return null; }
  }

  /* Pull the server copy once; push any device-only items up. */
  let synced = false;
  async function sync() {
    if (synced) return; synced = true;
    const rows = await api('GET', '?select=id,text,done,created_at,pos&archived_at=is.null&order=pos.asc.nullslast,created_at.asc');
    if (!rows) { synced = false; return; }
    const have = new Set(rows.map(r => r.id));
    const local = list.filter(x => !have.has(x.id));
    for (const x of local) await api('POST', '', { id: x.id, text: x.text, done: !!x.done, created_at: x.created_at });
    list = rows.map(r => ({ id: r.id, text: r.text, done: r.done, created_at: r.created_at, pos: r.pos })).concat(local);
    save(); paint();
  }

  function add(text) {
    text = String(text || '').trim().slice(0, 500); if (!text) return;
    const x = { id: uid(), text, done: false, created_at: new Date().toISOString(), pos: list.length };
    list.push(x); save(); paint(); api('POST', '', x);
  }
  function toggle(id) {
    const x = list.find(t => t.id === id); if (!x) return;
    x.done = !x.done; save(); paint();
    api('PATCH', '?id=eq.' + id, { done: x.done, done_at: x.done ? new Date().toISOString() : null });
  }
  function remove(id) { list = list.filter(t => t.id !== id); save(); paint(); api('DELETE', '?id=eq.' + id); }
  /* Scott 13 Dec 2026: drag handle added next to the X — reorder open to-dos; order saved in life_todos.pos */
  function reorder(ids) {
    const open = ids.map(id => list.find(t => t.id === id)).filter(Boolean), done = list.filter(t => t.done);
    list = open.concat(done); list.forEach((t, i) => { if (t.pos !== i) { t.pos = i; api('PATCH', '?id=eq.' + t.id, { pos: i }); } });
    save(); paint();
  }
  /* Scott 2 Jan 2027: completed to-dos go to the Archive page (ARCHIVED TO-DOS) instead of being deleted. */
  function clearDone() { const d = list.filter(t => t.done); list = list.filter(t => !t.done); save(); paint(); const at = new Date().toISOString(); d.forEach(t => api('PATCH', '?id=eq.' + t.id, { archived_at: at })); }

  const tick = done => `<span style="flex:0 0 22px;width:22px;height:22px;border-radius:50%;box-sizing:border-box;border:2px solid ${done ? '#2e7d32' : '#171717'};background:${done ? '#2e7d32' : '#fff'};color:#fff;display:grid;place-items:center;font:800 12px/1 Arial,sans-serif">${done ? '✓' : ''}</span>`;
  function html() {
    const open = list.filter(t => !t.done), done = list.filter(t => t.done);
    const row = t => `<li data-lt-id="${t.id}" style="display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid #eee">
      <button type="button" data-lt-tick="${t.id}" aria-label="${t.done ? 'Mark not done' : 'Mark done'}: ${esc(t.text)}" style="border:0;background:none;padding:0;cursor:pointer;display:flex">${tick(t.done)}</button>
      <span style="flex:1;font:400 15px/1.4 Arial,sans-serif;color:${t.done ? '#999' : '#171717'};${t.done ? 'text-decoration:line-through' : ''};overflow-wrap:anywhere">${esc(t.text)}</span>
      ${t.done ? '' : `<span data-lt-drag="${t.id}" role="button" aria-label="Drag to reorder: ${esc(t.text)}" title="Drag to reorder" style="touch-action:none;cursor:grab;padding:4px 6px;color:#999;display:flex"><svg width="14" height="20" viewBox="0 0 14 20" fill="currentColor" aria-hidden="true"><circle cx="4" cy="4" r="1.8"/><circle cx="10" cy="4" r="1.8"/><circle cx="4" cy="10" r="1.8"/><circle cx="10" cy="10" r="1.8"/><circle cx="4" cy="16" r="1.8"/><circle cx="10" cy="16" r="1.8"/></svg></span>`}<button type="button" data-lt-del="${t.id}" aria-label="Delete: ${esc(t.text)}" style="border:0;background:none;padding:2px 4px;cursor:pointer;color:#999;font:700 16px/1 Arial,sans-serif">✕</button></li>`;
    /* Scott 2 Jan 2027: the add box stays hidden until + ADD is tapped. */
    /* Scott 2 Jan 2027: list first; ARCHIVE COMPLETED (left) and + ADD (right) share the bottom row. */
    return `${list.length ? '' : '<div style="margin:8px 0 0;font:400 14px/1.4 Arial,sans-serif;color:#777">Nothing on your list yet.</div>'}
      <ul style="list-style:none;margin:10px 0 0;padding:0">${open.map(row).join('')}${done.map(row).join('')}</ul>
      <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;margin:12px 0 4px">
      ${done.length ? `<button type="button" data-lt-clear style="margin:0;flex:0 0 auto;border:0;background:#4a4a4a;padding:10px 14px;border-radius:8px;cursor:pointer;color:#fff;-webkit-text-fill-color:#fff;font:700 12px/1 Arial,sans-serif;letter-spacing:.08em;text-decoration:none">ARCHIVE COMPLETED (${done.length})</button>` : ''}
        <form data-lt-form style="display:flex;gap:8px;margin:0;flex:${addOpen ? '1 1 auto' : '0 0 auto'};justify-content:flex-end;min-width:0">
        <input data-lt-input type="text" ${addOpen ? '' : 'hidden'} maxlength="500" placeholder="Add a to-do…" aria-label="New to-do" style="${addOpen ? '' : 'display:none;'}flex:1;min-width:0;padding:10px 12px;border:1px solid #bbb;border-radius:8px;font:400 15px/1.3 Arial,sans-serif">
        <button type="submit" style="background:#000;color:#fff;border:0;border-radius:8px;padding:${addOpen ? '0 14px' : '10px 14px'};font:700 12px/1 Arial,sans-serif;letter-spacing:.08em;cursor:pointer;white-space:nowrap">+ ADD</button></form>
      </div>`;
  }
  let addOpen = false;
  function paint() {
    hosts.forEach(h => {
      if (!h.isConnected) { hosts.delete(h); return; }
      const inp = h.querySelector('[data-lt-input]'); const keep = inp ? inp.value : ''; const focused = inp && h.ownerDocument.activeElement === inp;
      h.innerHTML = html();
      const n = h.querySelector('[data-lt-input]'); if (n) { n.value = keep; if (focused) n.focus(); }
    });
  }
  function mount(host) {
    if (hosts.has(host)) return; hosts.add(host);
    host.addEventListener('submit', e => { if (!e.target.closest('[data-lt-form]')) return; e.preventDefault();
      if (!addOpen) { addOpen = true; paint(); host.querySelector('[data-lt-input]')?.focus(); return; }   /* first tap opens the box */
      const i = host.querySelector('[data-lt-input]'); const v = i.value; i.value = '';
      if (!v.trim()) { addOpen = false; paint(); return; }   /* tap + ADD with an empty box closes it */
      add(v); host.querySelector('[data-lt-input]')?.focus(); });
    host.addEventListener('keydown', e => { if (e.key === 'Escape' && e.target.matches('[data-lt-input]')) { addOpen = false; paint(); } });
    host.addEventListener('click', e => {
      const t = e.target.closest('[data-lt-tick]'); if (t) return toggle(t.dataset.ltTick);
      const d = e.target.closest('[data-lt-del]'); if (d) return remove(d.dataset.ltDel);
      if (e.target.closest('[data-lt-clear]')) clearDone();
    });
    host.addEventListener('pointerdown', e => {
      const hnd = e.target.closest('[data-lt-drag]'); if (!hnd) return; e.preventDefault();
      const li = hnd.closest('li'), ul = li.parentElement; li.style.background = '#f3f3f3'; li.style.opacity = '.85'; hnd.style.cursor = 'grabbing';
      const move = ev => {
        const items = [...ul.querySelectorAll('li')].filter(x => x !== li && x.querySelector('[data-lt-drag]'));
        let before = null; for (const x of items) { const r = x.getBoundingClientRect(); if (ev.clientY < r.top + r.height / 2) { before = x; break; } }
        if (before) ul.insertBefore(li, before); else { const last = items[items.length - 1]; if (last) last.after(li); }
      };
      const up = () => { host.ownerDocument.removeEventListener('pointermove', move); host.ownerDocument.removeEventListener('pointerup', up); host.ownerDocument.removeEventListener('pointercancel', up);
        reorder([...ul.querySelectorAll('li')].filter(x => x.querySelector('[data-lt-drag]')).map(x => x.dataset.ltId)); };
      host.ownerDocument.addEventListener('pointermove', move); host.ownerDocument.addEventListener('pointerup', up); host.ownerDocument.addEventListener('pointercancel', up);
    });
    paint(); sync();
  }
  window.ciLifeTodos = { mount, list: () => list.slice() };
})();
