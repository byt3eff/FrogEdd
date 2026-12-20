import { state, commit, groupById, groupsOf, questionsOf, playableOf, isDone, isComplete, favoriteQuestions, mistakeQuestions } from './store.js';
import { icon } from './icons.js';
import { logo, playMascot, bindMascotClick } from './logo.js';
import { esc, fmtClock } from './util.js';
import { modal } from './ui.js';

export function applyTheme() {
  document.documentElement.dataset.theme = state.settings.theme;
}

function navMenu(mode) {
  const items = [['solve', '#/quiz', 'play', 'Solve Quizzes'], ['mistakes', '#/quiz/yanlis', 'x', 'My Mistakes', state.mistakes.length],
    ['edit', '#/duzenle', 'pencil', 'Edit Quizzes'], ['settings', '#/ayarlar', 'settings', 'Settings']];
  return `<div class="dropdown nav-menu" data-dropdown="nav">${items.map(([k, h, i, l, n]) => `<a class="dd-item ${k === mode ? 'current' : ''} ${k === 'mistakes' ? 'mistakes-link' : ''}" href="${h}">${icon(i, 18)}<span>${l}</span>${n ? `<span class="dd-count">${n}</span>` : ''}</a>`).join('')}
    <div class="dd-sep"></div><button class="dd-item" data-action="help">${icon('help', 18)}<span>Help</span></button></div>`;
}

export function topActions(mode) {
  const dark = state.settings.theme === 'dark';
  return `<div class="top-actions">
    <button class="icon-btn mobile-only" data-action="side-toggle" aria-label="Question list">${icon('book', 22)}</button>
    <button class="icon-btn" data-action="toggle-theme" aria-label="Toggle theme" title="${dark ? 'Light theme' : 'Dark theme'}">${icon(dark ? 'sun' : 'moon', 22)}</button>
    <div class="menu-wrap"><button class="icon-btn" data-menu="nav" aria-label="Menu">${icon('menu', 26)}</button>${navMenu(mode)}</div>
  </div>`;
}

function statusIcon(e) {
  if (!e) return '';
  if (e.status === 'correct') return `<span class="qs ok">${icon('check', 18)}</span>`;
  if (e.status === 'timeout' || e.status === 'revealed' || e.status === 'missed') return `<span class="qs bad">${icon('x', 16)}</span>`;
  if (e.status === 'wrong') return '<span class="qs dot-bad"></span>';
  if (e.status === 'skipped') return `<span class="qs skip">${icon('minus', 16)}</span>`;
  return '';
}

/** Hafta/quiz listesi. mode: 'solve' | 'edit' | 'settings'. */
/** Açık (genişletilmiş) quiz grupları ve kapalı dersler — çöz ve düzenle ekranları paylaşır. */
export const openGroups = new Set();
export const closedCourses = new Set();

function groupHTML(g, { edit, qid, gid }) {
  const list = edit ? questionsOf(g.id) : playableOf(g.id);
  const base = edit ? '#/duzenle' : '#/quiz';
  const done = edit ? 0 : list.filter((q) => state.progress[q.id]?.status === 'correct').length;
  // Hepsi cevaplandı ama en az biri yanlış → sarı (tamamlanmadı); hepsi doğru → yeşil
  const answered = edit ? 0 : list.filter((q) => { const st = state.progress[q.id]?.status; return st && st !== 'skipped'; }).length;
  const finish = !edit && list.length ? (done === list.length ? 'done' : answered === list.length ? 'partial' : '') : '';
  const items = list.map((q, i) => `<li><a class="q-link ${q.id === qid ? 'active' : ''} ${!edit && state.progress[q.id]?.status === 'correct' ? 'solved' : ''}" href="${base}/${g.id}/${q.id}">Q${i + 1}${edit ? (isComplete(q) ? '' : '<span class="qs draft">draft</span>') : statusIcon(state.progress[q.id])}</a></li>`).join('');
  return `<div class="grp ${openGroups.has(g.id) ? 'open' : ''} ${g.id === gid ? 'current' : ''}" data-gid="${g.id}">
    <div class="grp-row"><button class="grp-head ${finish}" data-toggle-group="${g.id}"><span class="caret">▶</span><span class="grp-title">${esc(g.title)}</span>${!edit && list.length ? `<span class="grp-count ${done === list.length ? 'all' : finish}" title="${finish === 'partial' ? 'Finished with mistakes' : ''}">${done}/${list.length}</span>` : ''}</button>
    ${edit ? `<span class="grp-tools"><button class="mini-btn" data-g="up" title="Move up">${icon('up', 14)}</button><button class="mini-btn" data-g="down" title="Move down">${icon('down', 14)}</button><button class="mini-btn" data-g="rename" title="Rename">${icon('pencil', 14)}</button><button class="mini-btn danger" data-g="delete" title="Delete quiz">${icon('trash', 14)}</button></span>` : ''}</div>
    <ul class="q-list">${items}${edit ? `<li><button class="q-add" data-add-q="${g.id}">${icon('plus', 16)} Add question</button></li>` : list.length ? '' : '<li class="q-empty muted">No questions</li>'}</ul></div>`;
}

/** Ders → quiz → soru listesi. mode: 'solve' | 'edit' | 'settings'. */
export function sidebar({ mode, gid = null, qid = null, timer = 0, special = null, qtime = null }) {
  const edit = mode === 'edit';
  const courses = state.courses.map((c) => {
    const gs = groupsOf(c.id);
    return `<section class="course ${closedCourses.has(c.id) ? 'closed' : ''}" data-cid="${c.id}">
      <div class="course-row"><button class="course-head" data-toggle-course="${c.id}"><span class="caret">▶</span><span class="course-title">${esc(c.title)}</span><span class="course-count">${gs.length}</span></button>
      ${edit ? `<span class="grp-tools"><button class="mini-btn" data-c="add" title="Add a quiz to this course">${icon('plus', 14)}</button><button class="mini-btn" data-c="up" title="Move up">${icon('up', 14)}</button><button class="mini-btn" data-c="down" title="Move down">${icon('down', 14)}</button><button class="mini-btn" data-c="rename" title="Rename course">${icon('pencil', 14)}</button><button class="mini-btn danger" data-c="delete" title="Delete course">${icon('trash', 14)}</button></span>` : ''}</div>
      <div class="course-body">${gs.map((g) => groupHTML(g, { edit, qid, gid })).join('') || '<p class="muted q-empty">No quizzes in this course.</p>'}</div></section>`;
  }).join('');
  const favs = edit ? [] : favoriteQuestions();
  // Yanlışlarım turu: oturumdaki sorular (hangi quizden geldikleriyle)
  const specialSection = special ? `<section class="course mis-course ${closedCourses.has(special.id) ? 'closed' : ''}" data-cid="${special.id}">
      <div class="course-row"><button class="course-head" data-toggle-course="${special.id}"><span class="caret">▶</span><span class="course-title ${special.color ? `cat-title ${special.color}` : ''}">${esc(special.title)}</span><span class="course-count">${special.qs.length}</span></button></div>
      <div class="course-body"><ul class="q-list fav-list">${special.qs.map((q, i) => `<li><a class="q-link ${gid === special.id && q.id === qid ? 'active' : ''} ${(special.progress || state.progress)[q.id]?.status === 'correct' ? 'solved' : ''}" href="#/quiz/${special.id}/${q.id}"><span class="fav-label">Q${i + 1}<small>${esc(groupById(q.groupId)?.title || '')}</small></span>${statusIcon((special.progress || state.progress)[q.id])}</a></li>`).join('') || '<li class="q-empty muted">List is empty</li>'}</ul></div></section>` : '';
  // Solda kalıcı Mistakes bölümü: en az bir kez yanlış yapılan sorular, elle çıkarılana kadar burada
  const mis = edit || special ? [] : mistakeQuestions();
  const misSection = mis.length ? `<section class="course mis-course ${closedCourses.has('yanlis') ? 'closed' : ''}" data-cid="yanlis">
      <div class="course-row"><button class="course-head" data-toggle-course="yanlis"><span class="caret">▶</span><span class="course-title">✗ Mistakes</span><span class="course-count">${mis.length}</span></button></div>
      <div class="course-body"><ul class="q-list fav-list">${mis.map((q, i) => `<li><a class="q-link" href="#/quiz/yanlis/${q.id}"><span class="fav-label">Q${i + 1}<small>${esc(groupById(q.groupId)?.title || '')}</small></span>${statusIcon(state.progress[q.id])}</a></li>`).join('')}</ul></div></section>` : '';
  const favSection = favs.length ? `<section class="course fav-course ${closedCourses.has('fav') ? 'closed' : ''}" data-cid="fav">
      <div class="course-row"><button class="course-head" data-toggle-course="fav"><span class="caret">▶</span><span class="course-title">★ Favorite Questions</span><span class="course-count">${favs.length}</span></button></div>
      <div class="course-body"><ul class="q-list fav-list">${favs.map((q, i) => `<li><a class="q-link ${gid === 'fav' && q.id === qid ? 'active' : ''} ${state.progress[q.id]?.status === 'correct' ? 'solved' : ''}" href="#/quiz/fav/${q.id}"><span class="fav-label">Q${i + 1}<small>${esc(groupById(q.groupId)?.title || '')}</small></span>${statusIcon(state.progress[q.id])}</a></li>`).join('')}</ul></div></section>` : '';
  let foot;
  if (edit) {
    foot = `<div class="side-foot-btns"><button class="btn btn-outline full" data-action="add-group">${icon('plus', 16)} New Quiz</button>
      <a class="btn btn-primary full" href="${gid ? `#/quiz/${gid}` : '#/quiz'}">${icon('play', 14)} Back to Solving</a></div>`;
  } else {
    const qs = special && gid === special.id ? special.qs : gid === 'fav' ? favs : gid ? playableOf(gid) : [];
    const idx = qs.findIndex((q) => q.id === qid) + 1;
    const prog = special && gid === special.id && special.progress ? special.progress : state.progress;
    const done = qs.filter((q) => isDone(prog[q.id])).length;
    foot = `<div class="timer-row"><span class="timer">${icon('timer', 20)}<span id="quiz-timer">${fmtClock(timer)}</span></span><span>${idx > 0 ? idx : '–'} / ${qs.length}</span></div>
      <div class="progress"><div style="width:${qs.length ? (done / qs.length) * 100 : 0}%"></div></div>${qtimeRow(qtime)}`;
  }
  return `<aside class="sidebar ${edit ? 'edit-side' : ''}"><a class="brand" href="#/quiz">${logo()}</a>
    ${edit ? '<div class="side-mode">EDIT MODE</div>' : ''}
    <div class="side-scroll groups">${state.courses.length ? toggleAllButton([...(special ? [special.id] : []), ...(mis.length ? ['yanlis'] : []), ...(favs.length ? ['fav'] : []), ...state.courses.map((c) => c.id)]) : ''}${specialSection}${misSection}${favSection}${courses || '<p class="muted q-empty">No quizzes yet.</p>'}</div>
    ${mode === 'settings' ? '' : `<div class="timer-box">${foot}</div>`}</aside>`;
}

/** Sol alttaki kutuda açık sorunun süresi: çözülmüşse kaydedilen süre, değilse canlı süre. */
function qtimeRow(info) {
  if (!info) return '';
  if (info.kind === 'solved') {
    return `<div class="q-time solved">${icon('circleCheck', 16)}<span>${typeof info.time === 'number' ? `Solved in <b>${fmtClock(info.time)}</b>` : 'Solved'}</span></div>`;
  }
  if (info.kind === 'missed') return `<div class="q-time missed">${icon('x', 16)}<span>Not solved</span></div>`;
  return `<div class="q-time">${icon('timer', 16)}<span>This question: <span id="q-timer">${fmtClock(info.time)}</span></span></div>`;
}

/** Bütün klasörleri aynı anda açan/kapatan buton. */
function toggleAllButton(ids) {
  const allClosed = ids.every((id) => closedCourses.has(id));
  const label = allClosed ? 'Expand all folders' : 'Collapse all folders';
  return `<div class="side-tools"><button class="toggle-all" data-toggle-all aria-label="${label}" title="${label}">${icon(allClosed ? 'expandAll' : 'collapseAll', 18)}</button></div>`;
}

/** Butonun yazısını klasörlerin o anki durumuna göre günceller. */
function syncToggleAll(scope) {
  const btn = scope.querySelector('[data-toggle-all]');
  if (!btn) return;
  const sections = [...scope.querySelectorAll('.course[data-cid]')];
  const allClosed = sections.every((sec) => sec.classList.contains('closed'));
  const label = allClosed ? 'Expand all folders' : 'Collapse all folders';
  btn.innerHTML = icon(allClosed ? 'expandAll' : 'collapseAll', 18);
  btn.setAttribute('aria-label', label);
  btn.title = label;
}

/** Kenar çubuğunda ders ve quiz aç/kapa. */
export function mountGroupToggles(root) {
  root.querySelectorAll('[data-toggle-group]').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.toggleGroup;
    openGroups.has(id) ? openGroups.delete(id) : openGroups.add(id);
    b.closest('.grp').classList.toggle('open');
  }));
  root.querySelectorAll('[data-toggle-course]').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.toggleCourse;
    closedCourses.has(id) ? closedCourses.delete(id) : closedCourses.add(id);
    b.closest('.course').classList.toggle('closed');
    syncToggleAll(b.closest('.side-scroll') || document);
  }));
  root.querySelectorAll('[data-toggle-all]').forEach((btn) => btn.addEventListener('click', () => {
    const scope = btn.closest('.side-scroll');
    const sections = [...scope.querySelectorAll('.course[data-cid]')];
    const open = sections.every((sec) => sec.classList.contains('closed')); // hepsi kapalıysa aç, değilse kapat
    sections.forEach((sec) => {
      sec.classList.toggle('closed', !open);
      open ? closedCourses.delete(sec.dataset.cid) : closedCourses.add(sec.dataset.cid);
    });
    syncToggleAll(scope);
  }));
  root.querySelector('.q-link.active')?.scrollIntoView({ block: 'nearest' });
}

export const shell = (side, main, mode) =>
  `<div class="layout">${side}<div class="side-backdrop" data-action="side-close"></div><main class="main"><div class="page-top"><span></span>${topActions(mode)}</div>${main}</main></div>`;

export function showHelp() {
  modal({
    title: 'Help', wide: true,
    body: `<div class="help">
      <p><b>Solving quizzes:</b> Pick a question on the left, type the code's output into the <b>OUTPUT</b> box and press <b>Check</b> (Ctrl+Enter). Press Enter for a new line in multi-line output.</p>
      <p><b>True / False and multiple choice:</b> Click an option or pick it with the keyboard (T/F, A–E or 1–5) and press Enter to check. You get one try; an explanation is shown afterwards.</p>
      <p><b>Answer checking:</b> Type the output exactly as the code prints it: spaces, quotes and upper/lower case all matter.</p>
      <p><b>Favorites:</b> Press the ☆ star at the top right of a question to add it to Favorite Questions on the left.</p>
      <p><b>Timer:</b> The stopwatch at the bottom left restarts whenever you open a quiz. Below it you see how long the current question is taking, and for solved questions how long it took you.</p>
      <p><b>My Mistakes:</b> Questions you answer wrong are collected under <b>My Mistakes</b> in the menu. They also appear in the <b>✗ Mistakes</b> section on the left and stay there until you press <b>Remove from mistakes</b> on the question.</p>
      <p><b>Editing quizzes:</b> Menu → <b>Edit Quizzes</b>. Pick a question on the left or press <b>Add question</b>. Write the code and press <b>Run and fill</b> to fill in the correct answer automatically. Changes are saved automatically.</p>
      <p><b>Backup:</b> In Settings you can save all your quizzes to a file and load them on another computer.</p></div>`,
  });
}

let docBound = false;
export function mountChrome(root) {
  playMascot(root);
  bindMascotClick(root);
  root.querySelectorAll('[data-menu]').forEach((btn) => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const dd = btn.parentElement.querySelector('.dropdown');
    const wasOpen = dd.classList.contains('open');
    document.querySelectorAll('.dropdown.open').forEach((d) => d.classList.remove('open'));
    if (!wasOpen) dd.classList.add('open');
  }));
  root.querySelectorAll('[data-action]').forEach((el) => {
    const fn = GLOBAL[el.dataset.action];
    if (fn) el.addEventListener('click', (e) => fn(e, el));
  });
  if (!docBound) {
    docBound = true;
    const closeAll = () => document.querySelectorAll('.dropdown.open').forEach((d) => d.classList.remove('open'));
    document.addEventListener('click', (e) => { if (!e.target.closest('.dropdown') || e.target.closest('.dd-item')) closeAll(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
  }
}

const GLOBAL = {
  'toggle-theme': () => { state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark'; applyTheme(); commit(); },
  help: () => showHelp(),
  'side-toggle': () => document.querySelector('.layout')?.classList.toggle('side-open'),
  'side-close': () => document.querySelector('.layout')?.classList.remove('side-open'),
};

export { groupById };
