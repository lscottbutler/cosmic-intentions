import { esc, intentions, goalLetter } from '../app.js';
import { readNotes, _saveNotes } from './notes.js';

// Task notes share the existing private notes library. They are not thoughts
// for random display, journal entries, or input to roadmap generation.
export const TASK_NOTE_PENCIL = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 5 5-12 12-6 1 1-6Z"/><path d="m14 5 5 5"/></svg>';

export function taskNoteContext(goal, kind, taskId, code, taskText) {
  return { goalId: String(goal.id), goalTitle: goal.title || '', kind,
    taskId: String(taskId), code, taskText: String(taskText || '') };
}

export function taskNoteKey(context) {
  return JSON.stringify([context.goalId, context.kind, context.taskId]);
}

export function taskLinkedRecords(context, records = readNotes()) {
  const key = taskNoteKey(context);
  return records.filter(n => n && typeof n.text === 'string' && n.text.trim() && n.taskKey === key &&
    (n.cat === 'task' || (['goal-note', 'note'].includes(n.cat) && String(n.goal) === context.goalId)))
    .sort((a, b) => (a.ts || 0) - (b.ts || 0));
}

// Scott 27 Nov 2026: journal entries no longer show on to-do cards (kept in My Journal).
export function taskLinkedEntriesHTML(context, records = readNotes()) {
  const linked = taskLinkedRecords(context, records);
  return [{ label: 'NOTE', color: '#2e7d32', entries: linked.filter(n => n.cat !== 'note'), empty: 'No note yet.' },
    { label: 'JOURNAL', color: '#1e90ff', entries: linked.filter(n => n.cat === 'note'), empty: 'No journal entry yet.' }]
    .map(group => `<section class="goal-action-entry" data-linked-kind="${group.label.toLowerCase()}"${group.entries.length && group.label === 'NOTE' ? '' : ' hidden'}>
      <h4 title="${group.label}" aria-label="${group.label}" style="margin:0 0 6px;display:flex;align-items:center;gap:8px"><span style="width:34px;height:34px;border-radius:50%;background:${group.label === 'NOTE' ? '#000' : '#4e4e4e'};display:grid;place-items:center">${group.label === 'NOTE' ? `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z" fill="#fff"/><path d="M15 3v4h4" fill="none" stroke="#000" stroke-width="1.2"/><path d="M8.5 11h8M8.5 14h8M8.5 17h6" stroke="#000" stroke-width="1.4" stroke-linecap="round"/></svg>` : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="4" y="3" width="12" height="18" rx="1.5"/><path d="M7 8h6M7 12h6M7 16h3"/><path d="M20 6l-6.5 9.5-2 .8.3-2.1L18.3 4.7z" fill="#fff" stroke="none"/></svg>`}</span><span style="font:800 10px/1 Arial,sans-serif;letter-spacing:.06em;color:#333">${group.label}</span></h4>
      ${group.entries.length ? group.entries.map(n => `<div class="ci-tn-entry" data-note-id="${esc(n.id || '')}" style="display:flex;align-items:flex-start;gap:10px"><p style="flex:1;margin:0 0 8px;white-space:pre-wrap">${esc(n.text)}</p>${n.id ? `<button type="button" onclick="event.stopPropagation();ciTaskNoteEdit(this)" style="flex:0 0 auto;border:1px solid #bbb;background:#fff;border-radius:5px;padding:4px 8px;font:700 10px/1 Arial,sans-serif;letter-spacing:.06em;cursor:pointer">EDIT</button>` : ''}</div>`).join('') : `<p>${group.empty}</p>`}
    </section>`).join('');
}

function savedTaskNote(context) {
  const key = taskNoteKey(context);
  return readNotes().find(n => n && n.cat === 'task' && n.taskKey === key);
}

export function linkedGoalId(context, note) {
  // Older task notes inherit their source goal. Keep an explicit empty choice
  // distinct from that fallback so unlinking survives closing and reopening.
  return String(note && Object.hasOwn(note, 'goal') ? note.goal || '' : context.goalId);
}

function linkedGoalTitle(context, note) {
  const id = linkedGoalId(context, note);
  if (!id) return 'No goal linked';
  return intentions.find(g => String(g.id) === id)?.title || note?.goalTitle ||
    (id === context.goalId ? context.goalTitle : '') || 'Unavailable goal';
}

function goalOptions(context, note) {
  const selected = linkedGoalId(context, note);
  const unavailable = selected && !intentions.some(g => String(g.id) === selected);
  return `<option value=""${!selected ? ' selected' : ''}>— Link to a goal —</option>` +
    (unavailable ? `<option value="${esc(selected)}" selected>${esc(linkedGoalTitle(context, note))} (unavailable)</option>` : '') +
    intentions.map((g, i) => `<option value="${esc(String(g.id))}"${String(g.id) === selected ? ' selected' : ''}>${esc(goalLetter(g, i) + ' · ' + (g.title || '').replace(/^i am\s+/i, ''))}</option>`).join('');
}

export function taskNoteButton(context) {
  if (!context) return '';
  return `<button type="button" class="task-note-pencil" onclick="taskNoteToggle(this)" aria-label="Notes for ${esc(context.code)}" title="Task notes" aria-expanded="false">${TASK_NOTE_PENCIL}</button>`;
}

export function editorHTML(context, note) {
  return `<div class="task-note-editor"${note?.id ? ` data-note-id="${esc(note.id)}"` : ''} data-task-context="${esc(JSON.stringify(context))}" data-task-key="${esc(taskNoteKey(context))}">
    <label class="task-note-label">Your note<textarea rows="3" maxlength="10000" placeholder="Write a note about this task…" style="border:1px solid #e3e5e8 !important;border-radius:8px !important;box-shadow:none !important;outline-color:#c9ccd1" oninput="taskNoteChanged(this)" onchange="taskNoteSave(this)">${esc(note?.text || '')}</textarea></label>
    <label class="task-note-goal-label" style="display:none">Linked goal<select class="task-note-goal" title="Associate this note with a goal" onchange="taskNoteChanged(this);taskNoteSave(this)">${goalOptions(context, note)}</select></label>
    <div class="task-note-footer"><span class="task-note-status" role="status">${note ? 'Saved' : ''}</span><button type="button" onclick="taskNoteSave(this)">Save note</button></div>
  </div>`;
}

export function taskNotePanel(context) {
  if (!context) return '';
  return `<div class="task-note-panel" aria-hidden="true" inert><div class="task-note-panel-inner">${editorHTML(context, null)}</div></div>`;
}

export function taskNoteToggle(button) {
  const panel = button.closest('.wcard')?.querySelector('.task-note-panel');
  if (!panel) return;
  const editor = panel.querySelector('.task-note-editor');
  const open = !panel.classList.contains('is-open');
  if (!open && editor.dataset.dirty === 'true' && !taskNoteSave(editor)) return;
  if (open && editor.dataset.dirty !== 'true' && !editor.dataset.noteId) {
    editor.querySelector('textarea').value = '';
    editor.querySelector('.task-note-status').textContent = '';
  }
  panel.classList.toggle('is-open', open);
  panel.inert = !open;
  panel.setAttribute('aria-hidden', String(!open));
  button.setAttribute('aria-expanded', String(open));
  if (open) editor.querySelector('textarea').focus({ preventScroll: true });
}

export function taskNoteChanged(input) {
  const editor = input.closest('.task-note-editor');
  editor.dataset.dirty = 'true';
  editor.querySelector('.task-note-status').textContent = 'Unsaved changes';
}

export function taskNoteSave(source) {
  const editor = source.closest('.task-note-editor');
  if (!editor) return false;
  const status = editor.querySelector('.task-note-status');
  const text = editor.querySelector('textarea').value.trim();
  const context = JSON.parse(editor.dataset.taskContext);
  const goal = editor.querySelector('.task-note-goal').value;
  const key = taskNoteKey(context);
  const notes = readNotes();
  // Scott 22 Nov 2026: NOTE on a to-do always adds a NEW note; only an editor bound to a note id edits it.
  const existing = editor.dataset.noteId ? notes.find(n => n && n.id === editor.dataset.noteId) : null;
  if (!text) {
    if (!existing) { delete editor.dataset.dirty; return true; }
    status.textContent = 'Enter a note before saving.';
    return false;
  }
  const now = Date.now();
  const isJournal = editor.dataset.kind === 'journal' && !existing;
  const goalTitle = linkedGoalTitle(context, { goal,
    goalTitle: existing && linkedGoalId(context, existing) === goal ? existing.goalTitle : '' });
  if (existing) Object.assign(existing, { text, task: context, goal, goalTitle, updatedAt: now });
  else notes.push({ id: (isJournal ? 'note-' : 'task-') + crypto.randomUUID(), cat: isJournal ? 'note' : 'task', taskKey: key,
    task: context, text, goal: goal || context.goalId, goalTitle, ts: now, updatedAt: now, ...(isJournal ? { day: new Date().toLocaleDateString('en-CA') } : {}) });
  if (!_saveNotes(notes)) {
    status.textContent = 'Could not save. Keep this box open and try again.';
    return false;
  }
  delete editor.dataset.dirty;
  status.textContent = 'Saved';
  // Scott 22 Nov 2026: show saved notes/journal on the to-do card right away.
  document.querySelectorAll('.goal-action-records').forEach(h => { try { const c = JSON.parse(h.dataset.taskContext); if (taskNoteKey(c) === key) h.innerHTML = taskLinkedEntriesHTML(c); } catch (_) {} });
  // The same task appears in My Actions, Both, and the all-tasks list. Refresh
  // its other editors without overwriting a note that is still being typed.
  if (!existing) editor.querySelector('textarea').value = '';
  // Scott 1 Jan 2027: after adding a note, close the writing box (the saved note shows on the card).
  if (!existing && source.tagName === 'BUTTON') {
    const panel = editor.closest('.task-note-panel');
    if (panel) { panel.classList.remove('is-open'); panel.inert = true; panel.setAttribute('aria-hidden', 'true'); status.textContent = ''; }
  }
  document.querySelectorAll('.task-note-editor[data-note-id]').forEach(other => {
    if (other === editor || other.dataset.noteId !== editor.dataset.noteId || other.dataset.taskKey !== key || other.dataset.dirty === 'true') return;
    other.querySelector('textarea').value = text;
    other.querySelector('.task-note-goal').innerHTML = goalOptions(context, { goal, goalTitle });
    other.querySelector('.task-note-status').textContent = 'Saved';
  });
  const goalHeading = editor.closest('.master-task-note')?.querySelector('.master-task-note-goal');
  if (goalHeading) goalHeading.textContent = goalTitle;
  if (!editor.closest('#taskNotesList')) renderTaskNotesList();
  if (typeof window.renderGoalWorkspaceNotes === 'function') window.renderGoalWorkspaceNotes(editor);
  return true;
}

export function renderTaskNotesList() {
  const host = document.getElementById('taskNotesList');
  if (!host) return;
  const notes = readNotes().filter(n => n && n.text && ((n.cat === 'task' && n.task) || n.cat === 'goal-note'))
    .sort((a, b) => (b.updatedAt || b.ts || 0) - (a.updatedAt || a.ts || 0));
  host.innerHTML = notes.length ? notes.map(note => note.cat === 'goal-note' ? `<article class="master-task-note">
    <div class="master-task-note-source"><strong>Note</strong></div>
    <p class="master-task-note-goal">${esc(intentions.find(g => String(g.id) === String(note.goal))?.title || note.goalTitle || (note.goal ? 'Unavailable goal' : 'General note'))}</p>
    <p class="goal-note-text">${esc(note.text)}</p>
    ${note.goal ? `<button type="button" class="goal-workspace-link" data-goal-id="${esc(String(note.goal))}" onclick="openGoalWorkspace(this.dataset.goalId)">Open MY TO DO LIST</button>` : ''}
  </article>` : `<article class="master-task-note">
    <div class="master-task-note-source"><strong>${esc(note.task.code)}</strong><span>${note.task.kind === 'roadmap' ? 'Roadmap' : 'My Actions'}</span></div>
    <p class="master-task-note-goal">${esc(linkedGoalTitle(note.task, note))}</p>
    <h2>${esc(note.task.taskText)}</h2>${editorHTML(note.task, note)}
  </article>`).join('') : '<p class="task-notes-empty">No task notes yet. Tap the pencil beside any task to add one.</p>';
  const count = document.getElementById('taskNotesCount');
  if (count) count.textContent = `${notes.length} ${notes.length === 1 ? 'note' : 'notes'}`;
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => {
    document.querySelectorAll('.task-note-editor[data-dirty="true"]').forEach(taskNoteSave);
  });
  window.addEventListener('storage', event => {
    if (event.key === 'ci_notes' && !document.querySelector('#taskNotesList [data-dirty="true"]')) renderTaskNotesList();
  });
}

// Scott 22 Nov 2026: + NOTE / + JOURNAL on a to-do card open the writing box in that mode.
if (typeof window !== 'undefined') window.taskEntryOpen = (btn, kind) => {
  const card = btn.closest('.wcard'); const panel = card?.querySelector('.task-note-panel'); if (!panel) return;
  const editor = panel.querySelector('.task-note-editor');
  editor.dataset.kind = kind;
  const lbl = editor.querySelector('.task-note-label'); if (lbl?.firstChild) lbl.firstChild.textContent = kind === 'journal' ? 'Journal entry' : 'Your note';
  const ta = editor.querySelector('textarea'); ta.placeholder = kind === 'journal' ? 'Write a journal entry about this task…' : 'Write a note about this task…';
  const save = editor.querySelector('.task-note-footer button'); if (save) save.textContent = kind === 'journal' ? 'Save journal entry' : 'Save note';
  if (!panel.classList.contains('is-open')) { panel.classList.add('is-open'); panel.inert = false; panel.setAttribute('aria-hidden', 'false'); }
  ta.value = ''; ta.focus({ preventScroll: true });
};

// Scott 27 Nov 2026: saved to-do notes can be edited (or deleted) right where they show.
if (typeof window !== 'undefined') window.ciTaskNoteEdit = btn => {
  const row = btn.closest('.ci-tn-entry'); if (!row) return;
  const id = row.dataset.noteId; const all = readNotes(); const n = all.find(x => x && x.id === id); if (!n) return;
  const B = 'border:0;border-radius:5px;padding:7px 10px;font:700 11px/1 Arial,sans-serif;letter-spacing:.06em;cursor:pointer';
  row.innerHTML = `<div style="flex:1"><textarea rows="3" style="width:100%;box-sizing:border-box;border:1px solid #bbb;border-radius:6px;padding:8px;font:400 14px/1.4 Arial,sans-serif">${esc(n.text)}</textarea><div style="display:flex;gap:8px;justify-content:flex-end;margin:6px 0 8px"><button type="button" data-a="del" style="${B};background:#fff;color:#c62828;border:1px solid #c62828">DELETE</button><button type="button" data-a="cancel" style="${B};background:#eee;color:#000">CANCEL</button><button type="button" data-a="save" style="${B};background:#000;color:#fff">SAVE</button></div></div>`;
  const ta = row.querySelector('textarea'); ta.focus();
  const redraw = () => { try { window.renderWrapup?.(); } catch (_) {} try { window.dispatchEvent(new Event('ci-notes-changed')); } catch (_) {} };
  row.onclick = e => {
    const a = e.target.closest('button')?.dataset.a; if (!a) return; e.stopPropagation();
    const list = readNotes(); const i = list.findIndex(x => x && x.id === id); if (i < 0) return;
    if (a === 'save') { const t = ta.value.trim(); if (!t) return ta.focus(); list[i] = { ...list[i], text: t, updatedAt: Date.now() }; _saveNotes(list); }
    else if (a === 'del') { if (!confirm('Delete this note?')) return; list.splice(i, 1); _saveNotes(list); }
    redraw();
    if (a === 'cancel' || !window.renderWrapup) { const p = document.createElement('p'); p.style.cssText = 'flex:1;margin:0 0 8px;white-space:pre-wrap'; p.textContent = a === 'del' ? '' : (a === 'save' ? ta.value.trim() : n.text); row.innerHTML = ''; if (a !== 'del') { row.append(p); const b = document.createElement('button'); b.type = 'button'; b.textContent = 'EDIT'; b.style.cssText = btn.style.cssText; b.onclick = ev => { ev.stopPropagation(); window.ciTaskNoteEdit(b); }; row.append(b); } else row.remove(); row.onclick = null; }
  };
};
