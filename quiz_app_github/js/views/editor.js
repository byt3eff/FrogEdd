// Quiz düzenleme: quiz ekranının aynısı, ama kod ve cevap düzenlenebilir. Değişiklikler otomatik kaydedilir.
import { state, commit, QTYPES, MC_LETTERS, normalizeQuestion, groupById, courseById, groupsOf, questionById, questionsOf, addGroup, addCourse, addQuestion, deleteQuestion, deleteGroup, deleteCourse, moveQuestion, moveGroup, moveCourse, orderedGroups, isComplete } from '../store.js';
import { icon } from '../icons.js';
import { esc } from '../util.js';
import { shell, sidebar, openGroups, closedCourses, mountGroupToggles } from '../layout.js';
import { mountEditor } from '../editor.js';
import { runPython } from '../runner.js';
import { toast, confirmDialog, modal } from '../ui.js';

const DIFF = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
let lastType = 'output'; // yeni sorular son seçilen tipte açılır
let pendingSave = null; // gecikmeli kayıt (yazarken her tuşta kaydetmemek için)
/** Bekleyen kaydı hemen yazar (sayfa değişirken ya da uygulama kapanırken). */
export function flushPendingSave() { if (pendingSave) { const f = pendingSave; pendingSave = null; f(); } }

async function askTitle(title, value, label = 'Quiz name') {
  const v = await modal({
    title, body: `<label class="field"><span>${label}</span><input id="gt" value="${esc(value)}" maxlength="60"></label>`,
    actions: [{ label: 'Cancel', value: null }, { label: 'Save', cls: 'btn-primary', value: (ov) => ov.querySelector('#gt').value.trim() }],
    onMount: (ov) => {
      const inp = ov.querySelector('#gt');
      inp.select();
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') ov.querySelector('.btn-primary').click(); });
    },
  });
  return v || null;
}

/** Yeni quiz: ad + ders seçimi (veya yeni ders). */
async function askNewQuiz(defaultCourseId) {
  const NEW = '__new';
  const res = await modal({
    title: 'New quiz',
    body: `<label class="field"><span>Quiz name</span><input id="nq-title" maxlength="60" placeholder="e.g. Week 7 · Dictionaries"></label>
      <label class="field"><span>Course</span><select id="nq-course">${state.courses.map((c) => `<option value="${c.id}" ${c.id === defaultCourseId ? 'selected' : ''}>${esc(c.title)}</option>`).join('')}<option value="${NEW}" ${state.courses.length ? '' : 'selected'}>+ New course…</option></select></label>
      <label class="field" id="nq-new-wrap" ${state.courses.length ? 'hidden' : ''}><span>New course name</span><input id="nq-new" maxlength="60" placeholder="e.g. Data Structures"></label>`,
    actions: [{ label: 'Cancel', value: null }, { label: 'Create', cls: 'btn-primary', value: (ov) => ({
      title: ov.querySelector('#nq-title').value.trim(), course: ov.querySelector('#nq-course').value, newCourse: ov.querySelector('#nq-new').value.trim() }) }],
    onMount: (ov) => {
      const sel = ov.querySelector('#nq-course'), wrap = ov.querySelector('#nq-new-wrap');
      sel.addEventListener('change', () => { wrap.hidden = sel.value !== NEW; });
      ov.querySelectorAll('input').forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') ov.querySelector('.btn-primary').click(); }));
      setTimeout(() => ov.querySelector('#nq-title').focus());
    },
  });
  if (!res) return null;
  if (!res.title) { toast('Quiz name is required', 'warn'); return null; }
  let courseId = res.course;
  if (courseId === NEW) {
    if (!res.newCourse) { toast('Type a name for the new course', 'warn'); return null; }
    courseId = addCourse(res.newCourse).id;
  }
  return addGroup(res.title, courseId);
}

function typeBody(q) {
  if (q.type === 'output') {
    return `<div class="section-label">CODE</div>
    <div id="code-editor"></div>
    <div class="section-label label-row"><span>OUTPUT (CORRECT ANSWER)</span><button class="btn btn-sm" data-e="run">${icon('play', 13)} Run and fill</button></div>
    <div class="output"><span class="prompt">&gt;&gt;&gt;</span><textarea id="expected" spellcheck="false" placeholder="Write the code and press 'Run and fill', or type the output yourself">${esc(q.expected)}</textarea></div>
    <div id="run-result"></div>`;
  }
  const answer = q.type === 'tf'
    ? `<div class="section-label">CORRECT ANSWER</div>
      <div class="tf-pick">${[[true, 'True', 'check'], [false, 'False', 'x']].map(([v, l, ic]) => `<button class="choice ${q.answer === v ? 'selected' : ''}" data-tf="${v}">${icon(ic, 16)} ${l}</button>`).join('')}</div>`
    : `<div class="section-label label-row"><span>OPTIONS</span><small class="muted">Mark the correct option with the circle on the left</small></div>
      <div class="mc-edit">${q.choices.map((c, i) => `<label class="mc-row ${q.answer === i ? 'is-answer' : ''}">
        <input type="radio" name="mc-answer" value="${i}" ${q.answer === i ? 'checked' : ''} aria-label="${MC_LETTERS[i]} is correct">
        <span class="letter">${MC_LETTERS[i]}</span><input class="mc-input" data-mc="${i}" value="${esc(c)}" placeholder="${i < 2 ? 'Option text' : 'Option text (optional)'}"></label>`).join('')}</div>`;
  return `<div class="section-label">QUESTION</div>
    <textarea id="prompt" class="prompt-input" rows="2" placeholder="Question text. You can use \`code\` and **bold**.">${esc(q.prompt)}</textarea>
    <div class="section-label">CODE <small class="muted">(optional, shown with the question)</small></div>
    <div id="code-editor"></div>
    ${answer}
    <div class="section-label">EXPLANATION <small class="muted">(optional, shown after answering)</small></div>
    <textarea id="explanation" class="prompt-input" rows="2" placeholder="Why is this the correct answer?">${esc(q.explanation)}</textarea>`;
}

function questionMain(g, q, idx) {
  const d = q.difficulty || 1;
  return `<div class="quiz-wrap edit-wrap">
    <div class="q-head"><h1>Question ${idx}</h1>
      <span class="dots dots-edit" title="Difficulty: ${DIFF[d]}">${[1, 2, 3].map((i) => `<button class="${i <= d ? 'on' : ''}" data-diff="${i}" title="${DIFF[i]}" aria-label="Difficulty ${DIFF[i]}"></button>`).join('')}</span>
      <span class="muted small" id="diff-label">${DIFF[d]}</span>
      <div class="ed-tools">
        <select id="q-type" title="Question type">${Object.entries(QTYPES).map(([k, v]) => `<option value="${k}" ${k === q.type ? 'selected' : ''}>${v}</option>`).join('')}</select>
        <select id="move-group" title="Move to another quiz">${state.courses.map((c) => `<optgroup label="${esc(c.title)}">${groupsOf(c.id).map((x) => `<option value="${x.id}" ${x.id === g.id ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</optgroup>`).join('')}</select>
        <button class="icon-btn sm" data-e="up" title="Move up">${icon('up', 18)}</button>
        <button class="icon-btn sm" data-e="down" title="Move down">${icon('down', 18)}</button>
        <button class="icon-btn sm danger" data-e="delete" title="Delete question">${icon('trash', 18)}</button>
      </div></div>
    ${typeBody(q)}
    <div class="ed-bottom">
      <span class="save-state muted" id="save-state">${icon('check', 16)} Saved</span>
      <a class="btn btn-primary" href="#/quiz/${g.id}/${q.id}" id="preview-btn" ${isComplete(q) ? '' : 'hidden'}>${icon('play', 14)} Solve</a>
    </div></div>`;
}

export function renderEditor(gid, qid) {
  let g = groupById(gid);
  if (!g && orderedGroups().length) {
    g = orderedGroups()[0];
    const first = questionsOf(g.id)[0];
    return { redirect: first ? `#/duzenle/${g.id}/${first.id}` : `#/duzenle/${g.id}` };
  }
  let q = null, main;
  if (!g) {
    main = `<div class="quiz-wrap empty-state"><div class="summary-emoji">🐢</div><h1>No quizzes yet</h1><p class="muted">Create your first quiz to get started.</p>
      <button class="btn btn-primary" data-action="add-group">${icon('plus', 16)} New Quiz</button></div>`;
  } else {
    openGroups.add(g.id);
    closedCourses.delete(g.courseId);
    const qs = questionsOf(g.id);
    q = qs.find((x) => x.id === qid);
    if (!q && qs.length) return { redirect: `#/duzenle/${g.id}/${qs[0].id}` };
    main = q ? questionMain(g, q, qs.indexOf(q) + 1)
      : `<div class="quiz-wrap empty-state"><div class="summary-emoji">📝</div><h1>${esc(g.title)}</h1><p class="muted">This quiz has no questions yet.</p>
        <button class="btn btn-primary" data-add-q="${g.id}">${icon('plus', 16)} Add First Question</button></div>`;
  }
  return { html: shell(sidebar({ mode: 'edit', gid: g?.id, qid: q?.id }), main, 'edit'), mount: (root) => mount(root, g, q) };
}

function mount(root, g, q) {
  mountGroupToggles(root);
  const rerender = () => window.dispatchEvent(new Event('hashchange'));

  // ---- Kenar çubuğu: quiz ve soru ekleme/düzenleme ----
  const openNewQuiz = (ng) => {
    const nq = addQuestion(ng.id, lastType);
    closedCourses.delete(ng.courseId);
    commit({ silent: true });
    location.hash = `#/duzenle/${ng.id}/${nq.id}`;
  };
  root.querySelectorAll('[data-action="add-group"]').forEach((b) => b.addEventListener('click', async () => {
    const ng = await askNewQuiz(g?.courseId || state.courses[0]?.id);
    if (ng) openNewQuiz(ng);
  }));
  root.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', async (e) => {
    e.stopPropagation();
    const c = courseById(b.closest('.course').dataset.cid);
    switch (b.dataset.c) {
      case 'add': {
        const t = await askTitle(`${c.title}: new quiz`, '');
        if (t) openNewQuiz(addGroup(t, c.id));
        break;
      }
      case 'up': case 'down': moveCourse(c.id, b.dataset.c === 'up' ? -1 : 1); commit(); break;
      case 'rename': {
        const t = await askTitle('Rename course', c.title, 'Course name');
        if (t) { c.title = t; commit(); }
        break;
      }
      case 'delete': {
        const gs = groupsOf(c.id);
        const n = gs.reduce((a, x) => a + questionsOf(x.id).length, 0);
        if (!(await confirmDialog({ title: 'Delete course', body: `<b>${esc(c.title)}</b>${gs.length ? ` and its ${gs.length} quiz(zes) with ${n} question(s)` : ''} will be deleted. This cannot be undone.`, ok: 'Delete', danger: true }))) return;
        const wasCurrent = g && g.courseId === c.id;
        deleteCourse(c.id);
        commit({ silent: true });
        if (wasCurrent) location.hash = '#/duzenle'; else rerender();
        break;
      }
    }
  }));
  root.querySelectorAll('[data-add-q]').forEach((b) => b.addEventListener('click', () => {
    const nq = addQuestion(b.dataset.addQ, lastType);
    commit({ silent: true });
    location.hash = `#/duzenle/${nq.groupId}/${nq.id}`;
  }));
  root.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', async (e) => {
    e.stopPropagation();
    const grp = groupById(b.closest('.grp').dataset.gid);
    switch (b.dataset.g) {
      case 'up': case 'down': moveGroup(grp.id, b.dataset.g === 'up' ? -1 : 1); commit(); break;
      case 'rename': {
        const t = await askTitle('Rename quiz', grp.title);
        if (t) { grp.title = t; commit(); }
        break;
      }
      case 'delete': {
        const n = questionsOf(grp.id).length;
        if (!(await confirmDialog({ title: 'Delete quiz', body: `<b>${esc(grp.title)}</b>${n ? ` and its ${n} question(s)` : ''} will be deleted. This cannot be undone.`, ok: 'Delete', danger: true }))) return;
        deleteGroup(grp.id);
        commit({ silent: true });
        if (g?.id === grp.id) location.hash = '#/duzenle'; else rerender();
        break;
      }
    }
  }));
  if (!q) return;

  // ---- Soru alanı: otomatik kayıt ----
  const saveState = root.querySelector('#save-state');
  const preview = root.querySelector('#preview-btn');
  let timer = null;
  const save = (immediate = false) => {
    saveState.innerHTML = 'Saving…';
    clearTimeout(timer);
    const run = () => {
      clearTimeout(timer);
      pendingSave = null;
      commit({ silent: true });
      saveState.innerHTML = `${icon('check', 16)} Saved`;
      const link = root.querySelector('.q-link.active');
      const complete = isComplete(q);
      preview.hidden = !complete;
      if (link) {
        const tag = link.querySelector('.draft');
        if (complete && tag) tag.remove();
        if (!complete && !tag) link.insertAdjacentHTML('beforeend', '<span class="qs draft">draft</span>');
      }
    };
    if (immediate) run(); else { pendingSave = run; timer = setTimeout(run, 400); }
  };
  const answerChanged = () => { delete state.progress[q.id]; };

  const ed = mountEditor(root.querySelector('#code-editor'), { value: q.code, minLines: q.type === 'output' ? 6 : 3, onChange: (v) => { q.code = v; answerChanged(); save(); } });
  const exp = root.querySelector('#expected');
  exp?.addEventListener('input', () => { q.expected = exp.value; answerChanged(); save(); });
  const autosize = (t) => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; };
  root.querySelectorAll('.prompt-input').forEach((t) => { autosize(t); t.addEventListener('input', () => autosize(t)); });
  root.querySelector('#prompt')?.addEventListener('input', (e) => { q.prompt = e.target.value; answerChanged(); save(); });
  root.querySelector('#explanation')?.addEventListener('input', (e) => { q.explanation = e.target.value; save(); });
  root.querySelectorAll('[data-tf]').forEach((b) => b.addEventListener('click', () => {
    q.answer = b.dataset.tf === 'true';
    root.querySelectorAll('[data-tf]').forEach((x) => x.classList.toggle('selected', x === b));
    answerChanged(); save(true);
  }));
  root.querySelectorAll('[data-mc]').forEach((inp) => inp.addEventListener('input', () => { q.choices[+inp.dataset.mc] = inp.value; answerChanged(); save(); }));
  root.querySelectorAll('input[name="mc-answer"]').forEach((r) => r.addEventListener('change', () => {
    q.answer = +r.value;
    root.querySelectorAll('.mc-row').forEach((row, i) => row.classList.toggle('is-answer', i === q.answer));
    answerChanged(); save(true);
  }));
  root.querySelector('#q-type').addEventListener('change', (e) => {
    Object.assign(q, normalizeQuestion({ ...q, type: e.target.value }));
    lastType = q.type;
    answerChanged();
    commit({ silent: true });
    rerender();
  });
  root.querySelectorAll('[data-diff]').forEach((b) => b.addEventListener('click', () => {
    q.difficulty = +b.dataset.diff;
    root.querySelectorAll('[data-diff]').forEach((x) => x.classList.toggle('on', +x.dataset.diff <= q.difficulty));
    root.querySelector('#diff-label').textContent = DIFF[q.difficulty];
    save(true);
  }));
  root.querySelector('#move-group').addEventListener('change', (e) => {
    q.groupId = e.target.value;
    openGroups.add(q.groupId);
    commit({ silent: true });
    toast('Question moved', 'ok');
    location.hash = `#/duzenle/${q.groupId}/${q.id}`;
  });
  const out = root.querySelector('#run-result');
  const acts = {
    up: () => { moveQuestion(q.id, -1); commit(); },
    down: () => { moveQuestion(q.id, 1); commit(); },
    delete: async () => {
      if (!(await confirmDialog({ title: 'Delete question', body: 'This question will be deleted. This cannot be undone.', ok: 'Delete', danger: true }))) return;
      const list = questionsOf(q.groupId);
      const i = list.indexOf(q);
      const next = list[i + 1] || list[i - 1];
      deleteQuestion(q.id);
      commit({ silent: true });
      location.hash = next ? `#/duzenle/${q.groupId}/${next.id}` : `#/duzenle/${q.groupId}`;
    },
    run: async (btn) => {
      if (!q.code.trim()) { toast('Write the code first', 'warn'); ed.focus(); return; }
      btn.disabled = true;
      const old = btn.innerHTML;
      btn.innerHTML = 'Running…';
      try {
        const r = await runPython(q.code);
        if (r.ok) {
          exp.value = q.expected = r.output;
          answerChanged();
          save(true);
          out.innerHTML = r.output ? '' : `<div class="feedback bad">${icon('x', 18)}<span>The code ran but printed nothing. Don't forget to add <code>print()</code>.</span></div>`;
          if (r.output) toast('Correct answer filled in', 'ok');
        } else {
          out.innerHTML = `<div class="feedback bad">${icon('x', 18)}<span><b>The code has an error:</b> ${esc(r.error)}</span></div>`;
        }
      } catch (e) {
        out.innerHTML = `<div class="feedback bad">${icon('x', 18)}<span>${esc(e.message)}</span></div>`;
      }
      btn.disabled = false;
      btn.innerHTML = old;
    },
  };
  root.querySelectorAll('[data-e]').forEach((b) => b.addEventListener('click', () => acts[b.dataset.e](b)));
  if (q.type === 'output' ? !q.code : !q.prompt) (q.type === 'output' ? ed : root.querySelector('#prompt')).focus();
}
