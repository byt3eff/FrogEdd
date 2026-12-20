import { state, commit, groupById, questionById, playableOf, isDone, orderedGroups, courseById, isFavorite, toggleFavorite, favoriteQuestions, addMistake, removeMistake, mistakeOf, mistakeQuestions, MISTAKE_CATS, MC_LETTERS, QTYPES } from '../store.js';
import { codeBlock } from '../highlight.js';
import { icon } from '../icons.js';
import { esc, fmtClock, answersMatch, richText } from '../util.js';
import { shell, sidebar, openGroups, closedCourses, mountGroupToggles } from '../layout.js';
import { toast, confirmDialog } from '../ui.js';
import { mascotReact } from '../logo.js';

const S = { bloom: null, groupId: null, elapsed: 0, qid: null, drafts: {}, selected: {}, shake: null, qTimes: {} }; // qTimes: soru başına geçen süre (sn)
let keyHandler = null;
const clearKeys = () => { if (keyHandler) document.removeEventListener('keydown', keyHandler); keyHandler = null; };
const DIFF = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
export const FAV_ID = 'fav';
const FAV_GROUP = { id: FAV_ID, title: 'Favorite Questions', courseId: null };
export const MIS_ID = 'yanlis';
/** Yanlışlarım rotaları: 'yanlis' (hepsi) ve 'yanlis-<tür>' (dikkat / hatirla / calis). */
export const isMisId = (gid) => gid === MIS_ID || (typeof gid === 'string' && gid.startsWith(MIS_ID + '-') && !!MISTAKE_CATS[gid.slice(MIS_ID.length + 1)]);
export const misCatOf = (gid) => (gid === MIS_ID ? null : gid.slice(MIS_ID.length + 1));
const misGroup = (gid) => { const c = MISTAKE_CATS[misCatOf(gid)]; return { id: gid, title: c ? c.title : 'My Mistakes', courseId: null, cat: misCatOf(gid) }; };
/** Yanlışlarım oturumu başlarken alınan soru listesi (çözdükçe liste kaymasın diye). */
export const misSession = { ids: [], fixed: new Set(), progress: {} };
/** Yanlışlarım turunda cevaplar ayrı tutulur; asıl quizdeki işaretler bozulmaz. */
const P = () => (isMisId(S.groupId) ? misSession.progress : state.progress);

/** Varsayılan: çözülmemiş sorusu olan ilk quizin ilk çözülmemiş sorusu. */
export function defaultQuizRoute() {
  const groups = orderedGroups().filter((g) => playableOf(g.id).length);
  const g = groups.find((g) => playableOf(g.id).some((q) => !isDone(state.progress[q.id]))) || groups[0] || orderedGroups()[0];
  if (!g) return '#/duzenle';
  const qs = playableOf(g.id);
  const q = qs.find((q) => !isDone(state.progress[q.id])) || qs[0];
  return q ? `#/quiz/${g.id}/${q.id}` : `#/quiz/${g.id}`;
}

export function quizTick() {
  if (!S.groupId || !S.qid) return; // sonuç ve boş ekranlarda sayma
  S.elapsed++;
  const t = document.getElementById('quiz-timer');
  if (t) t.textContent = fmtClock(S.elapsed);
  // Açık soru henüz bitmediyse o sorunun kendi süresi de akar
  if (!isDone(P()[S.qid])) {
    S.qTimes[S.qid] = (S.qTimes[S.qid] || 0) + 1;
    const qt = document.getElementById('q-timer');
    if (qt) qt.textContent = fmtClock(S.qTimes[S.qid]);
  }
}

/** Sol alttaki kutu için o anki sorunun süre bilgisi. */
function questionTimeInfo(q) {
  if (!q) return null;
  const e = P()[q.id];
  if (e?.status === 'correct') return { kind: 'solved', time: e.time };
  if (isDone(e)) return { kind: 'missed' };
  return { kind: 'live', time: S.qTimes[q.id] || 0 };
}
export const leaveQuiz = () => { S.groupId = null; S.qid = null; clearKeys(); };

const dots = (d) => `<span class="dots" title="${DIFF[d] || ''}">${[1, 2, 3].map((i) => `<i class="${i <= d ? 'on' : ''}"></i>`).join('')}</span>`;
const STAR = (on) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l2.8 5.7 6.3.9-4.55 4.43 1.07 6.27L12 17.1l-5.62 2.97 1.07-6.27L2.9 9.4l6.3-.9z"/></svg>`;

function header(q, idx) {
  const fav = isFavorite(q.id);
  return `<div class="q-head"><h1>Question ${idx}</h1>${dots(q.difficulty || 1)}
    ${q.type !== 'output' ? `<span class="q-type">${QTYPES[q.type]}</span>` : ''}
    ${mistakeOf(q.id) ? `<button class="mis-btn" id="mis-btn" title="Remove this question from My Mistakes">${icon('x', 14)} Remove from mistakes</button>` : ''}
    <button class="fav-btn ${fav ? 'on' : ''}" id="fav-btn" aria-pressed="${fav}" title="${fav ? 'Remove from favorites' : 'Add to favorites'}">${STAR(fav)}</button></div>`;
}

function outputBody(q, e, done) {
  const value = done ? (e.answer || '') : (S.drafts[q.id] ?? (e?.status === 'wrong' ? e.answer : '') ?? '');
  return `${codeBlock(q.code)}
    <div class="section-label">OUTPUT</div>
    <div class="output ${e?.status === 'correct' ? 'is-ok' : done ? 'is-bad' : ''}"><span class="prompt">&gt;&gt;&gt;</span>
      <textarea id="answer" spellcheck="false" autocomplete="off" ${done ? 'readonly' : ''} aria-label="Output">${esc(value)}</textarea></div>`;
}

function choiceBody(q, e, done) {
  const opts = q.type === 'tf'
    ? [{ v: 'true', label: 'True', key: 'T', ic: 'check' }, { v: 'false', label: 'False', key: 'F', ic: 'x' }]
    : q.choices.map((c, i) => ({ v: String(i), label: c, key: MC_LETTERS[i] })).filter((o) => o.label.trim());
  const correct = String(q.answer);
  const picked = done ? String(e.choice) : S.selected[q.id];
  const cls = (v) => {
    if (!done) return v === picked ? 'selected' : '';
    if (v === correct) return 'is-correct';
    if (v === picked) return 'is-wrong';
    return 'dim';
  };
  return `<div class="q-prompt">${richText(q.prompt)}</div>
    ${q.code.trim() ? codeBlock(q.code) : ''}
    <div class="choices ${q.type === 'tf' ? 'tf' : ''}" role="radiogroup">
      ${opts.map((o) => `<button class="choice ${cls(o.v)}" data-choice="${o.v}" role="radio" aria-checked="${o.v === picked}" ${done ? 'disabled' : ''}>
        <span class="letter">${o.ic ? icon(o.ic, 16) : o.key}</span><span class="choice-text">${q.type === 'tf' ? o.label : richText(o.label)}</span></button>`).join('')}
    </div>`;
}

function feedbackHTML(q, e) {
  if (!e) return '';
  const expl = q.explanation ? `<div class="explain">${icon('book', 16)}<div>${richText(q.explanation)}</div></div>` : '';
  const fixed = isMisId(S.groupId) && misSession.fixed.has(q.id) ? ' Removed from My Mistakes ✓' : '';
  if (e.status === 'correct') return `<div class="feedback ok">${icon('circleCheck', 20)}<span><b>Correct!</b>${e.wrong === 0 && q.type === 'output' ? ' First try 🎯' : ''}${fixed}</span></div>${expl}`;
  if (e.status === 'missed') {
    const right = q.type === 'tf' ? (q.answer ? 'True' : 'False') : `${MC_LETTERS[q.answer]}) ${q.choices[q.answer]}`;
    return `<div class="feedback bad">${icon('x', 20)}<span><b>Wrong.</b> Correct answer: <b>${richText(right)}</b></span></div>${expl}`;
  }
  if (e.status === 'timeout' || e.status === 'revealed') return `<div class="feedback bad">${icon('x', 20)}<span><b>Answer revealed.</b> Correct output:</span></div><pre class="expected">${esc(q.expected)}</pre>`;
  if (e.status === 'wrong') { const sh = S.shake === q.id; return `<div class="feedback bad ${sh ? 'shake' : ''}">${icon('x', 20)}<span><b>Wrong answer.</b> Try again (wrong attempt #${e.wrong}).</span></div>`; }
  return '';
}

/** Doğru cevaptan sonra butonların altında açan çiçekler. */
function garden() {
  const cols = [['#f472b6', '#fbcfe8'], ['#facc15', '#fef08a'], ['#a78bfa', '#ddd6fe'], ['#fb7185', '#fecdd3'], ['#38bdf8', '#bae6fd'], ['#f97316', '#fed7aa'], ['#f472b6', '#fbcfe8'], ['#facc15', '#fef08a'], ['#a78bfa', '#ddd6fe']];
  const flowers = cols.map(([c, c2], i) => {
    const h = 46 + ((i * 37) % 5) * 10, x = 14 + i * 26, d = i * 0.08;
    const petals = [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="0" cy="-7" rx="4.2" ry="7" fill="${a % 120 ? c2 : c}" transform="rotate(${a})"/>`).join('');
    return `<g class="bloom" style="--d:${d}s" transform="translate(${x} 118)">
      <path class="stem" d="M0 0 q${i % 2 ? 3 : -3} -${h / 2} 0 -${h}" pathLength="1" stroke="#4caf50" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path class="leaf" d="M0 -${h * 0.38} q${i % 2 ? -11 : 11} -4 ${i % 2 ? -12 : 12} -12 q${i % 2 ? 8 : -8} 1 ${i % 2 ? 12 : -12} 12z" fill="#66bb6a"/>
      <g class="head" transform="translate(0 -${h})"><g class="petals">${petals}<circle r="4.4" fill="#fbbf24"/><circle r="2" fill="#f59e0b"/></g></g></g>`;
  }).join('');
  // Solda siyah, sağda beyaz kedi: çiçekler açınca ikisi aynı anda çiçeklerin içine zıplar
  // İki kedi tam ortada (x=118) burun buruna buluşur; buluştukları an minik kalpler çıkar
  const cats = cat('black', -46, 119, 140.5) + cat('white', 286, 119, -144.5);
  const HEART = 'M0 0 c-1.6 -2.6 -6 -1.8 -6 1.6 c0 3.2 4 5.2 6 7.6 c2 -2.4 6 -4.4 6 -7.6 c0 -3.4 -4.4 -4.2 -6 -1.6z';
  const hearts = [[0, 0, 1.35, '#fb7185', 0], [-11, 4, 0.95, '#f472b6', 0.12], [11, 3, 1, '#f43f5e', 0.2], [-5, -3, 0.75, '#fda4af', 0.34], [6, 6, 0.8, '#ec4899', 0.46]]
    .map(([hx, hy, sc, c, d]) => `<g transform="translate(${118 + hx} ${62 + hy})"><g class="heart" style="--hd:${d}s"><path d="${HEART}" transform="scale(${sc})" fill="${c}"/></g></g>`).join('');
  return `<div class="garden" aria-hidden="true"><svg viewBox="-70 0 380 120" preserveAspectRatio="xMidYMax meet">${flowers}${cats}<g class="hearts">${hearts}</g></svg></div>`;
}

/** Oturan kedi; sağa bakar (dx < 0 ise aynalanıp sola bakar). dx: zıplayacağı yatay mesafe. */
function cat(kind, x, y, dx) {
  const w = kind === 'white';
  const fur = w ? '#f8fafc' : '#1f2328', line = w ? '#b8c2cf' : '#5b6472', eye = w ? '#38bdf8' : '#facc15', inner = w ? '#fbcfe8' : '#3a3f47';
  const st = `stroke="${line}" stroke-width="1"`;
  return `<g transform="translate(${x} ${y})"><g class="cat" style="--dx:${dx}px"><g class="cat-y"><g class="cat-body" transform="scale(${dx < 0 ? -1.45 : 1.45} 1.45)">
    <g class="cat-tail"><path d="M-9 -5 q-13 -1 -11 -19" stroke="${line}" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="M-9 -5 q-13 -1 -11 -19" stroke="${fur}" stroke-width="3.6" fill="none" stroke-linecap="round"/></g>
    <ellipse cx="0" cy="-10" rx="10.5" ry="10" fill="${fur}" ${st}/>
    <ellipse cx="-4" cy="-1.5" rx="3.6" ry="2.2" fill="${fur}" ${st}/><ellipse cx="5" cy="-1.5" rx="3.6" ry="2.2" fill="${fur}" ${st}/>
    <path d="M1 -26 l1.5 -9 l6 6z M9 -29.5 l5.5 -6.5 l1.2 9z" fill="${fur}" ${st} stroke-linejoin="round"/>
    <path d="M2.6 -28 l0.8 -4.4 l2.8 2.8z M10.6 -30 l2.8 -3.2 l0.6 4.4z" fill="${inner}"/>
    <circle cx="7" cy="-23" r="8.5" fill="${fur}" ${st}/>
    <ellipse class="cat-eye" cx="4.2" cy="-24" rx="1.7" ry="2.2" fill="${eye}"/><ellipse class="cat-eye" cx="10.4" cy="-24" rx="1.7" ry="2.2" fill="${eye}"/>
    <ellipse cx="4.4" cy="-23.8" rx=".6" ry="1.6" fill="#111"/><ellipse cx="10.6" cy="-23.8" rx=".6" ry="1.6" fill="#111"/>
    <path d="M6.6 -20 h2 l-1 1.2z" fill="#f9a8d4"/>
    <path d="M7.6 -18.8 q-1.2 1.4 -2.4 .4 M7.6 -18.8 q1.2 1.4 2.4 .4" stroke="${w ? '#94a3b8' : '#9ca3af'}" stroke-width=".6" fill="none" stroke-linecap="round"/>
    <path d="M13 -20 l6 -1 M13 -18.8 l6 .6 M2 -20 l-5 -1 M2 -18.8 l-5 .6" stroke="${w ? '#94a3b8' : '#6b7280'}" stroke-width=".4"/>
  </g></g></g></g>`;
}

function questionMain(q, idx, total) {
  const e = P()[q.id];
  const done = isDone(e);
  const body = q.type === 'output' ? outputBody(q, e, done) : choiceBody(q, e, done);
  const fb = feedbackHTML(q, e);
  S.shake = null;
  const actions = done
    ? `<button class="btn btn-ghost" data-q="reset">${icon('reset', 16)} Try Again</button><button class="btn btn-primary" data-q="next">${idx === total ? 'Finish Quiz' : 'Next Question'} ${icon('arrowRight', 16)}</button>`
    : `${q.type === 'output' && (e?.wrong || 0) >= 2 ? `<button class="btn btn-ghost" data-q="reveal">${icon('eye', 16)} Show Answer</button>` : ''}<button class="btn" data-q="skip">Skip</button><button class="btn btn-primary" data-q="check">Check</button>`;
  return `<div class="quiz-wrap">${header(q, idx)}${body}${fb}<div class="q-actions">${actions}</div>${S.bloom === q.id && e?.status === 'correct' ? garden() : ''}</div>`;
}

function summaryMain(g, qs) {
  const correct = qs.filter((q) => P()[q.id]?.status === 'correct').length;
  const pending = qs.filter((q) => !isDone(P()[q.id]));
  const all = orderedGroups();
  const nextG = g.id === FAV_ID || isMisId(g.id) ? null : all.slice(all.indexOf(g) + 1).find((x) => playableOf(x.id).length);
  const course = courseById(g.courseId)?.title;
  return `<div class="quiz-wrap summary">
    <div class="summary-emoji">${pending.length ? '🐢' : '🎉'}</div>
    <h1>${pending.length ? 'Almost done!' : isMisId(g.id) ? 'Review round finished!' : 'Quiz completed!'}</h1>
    ${isMisId(g.id) ? `<p>${mistakeQuestions(g.cat).length} question(s) in ${esc(g.title)}. They stay here until you remove them.</p>` : ''}
    <p class="muted">${course ? `${esc(course)} · ` : ''}${esc(g.title)}</p>
    <div class="summary-stats"><div><b>${correct} / ${qs.length}</b><span>Correct</span></div><div><b>${fmtClock(S.elapsed)}</b><span>Time</span></div></div>
    ${pending.length ? `<p>${pending.length} question(s) not answered yet.</p>` : ''}
    <div class="q-actions center">
      ${pending.length ? `<a class="btn btn-primary" href="#/quiz/${g.id}/${pending[0].id}">Go to unanswered question</a>` : ''}
      <button class="btn" data-q="restart">${icon('reset', 16)} Start Over</button>
      ${nextG ? `<a class="btn ${pending.length ? '' : 'btn-primary'}" href="#/quiz/${nextG.id}">Next Quiz ${icon('arrowRight', 16)}</a>` : ''}
    </div></div>`;
}

export function renderQuiz(gid, qid) {
  const isFav = gid === FAV_ID, isMis = isMisId(gid);
  const g = isFav ? FAV_GROUP : isMis ? misGroup(gid) : groupById(gid);
  if (!g) return { redirect: defaultQuizRoute() };
  if (S.groupId !== g.id || (isMis && !qid)) {
    S.groupId = g.id; S.elapsed = 0;
    if (isMis) {
      // Yeni tekrar turu: listeyi sabitle ve bu soruları temiz başlat
      misSession.ids = mistakeQuestions(g.cat).map((x) => x.id);
      misSession.fixed = new Set();
      misSession.progress = {};
      misSession.ids.forEach((id) => { delete S.drafts[id]; delete S.selected[id]; delete S.qTimes[id]; });
    }
    if (isFav || isMis) closedCourses.delete(g.id); else { openGroups.add(g.id); closedCourses.delete(g.courseId); }
  }
  const qs = isFav ? favoriteQuestions() : isMis ? misSession.ids.map(questionById).filter(Boolean) : playableOf(g.id);
  let q = null, main;
  S.qid = null;
  if (!qs.length && isMis) {
    main = `<div class="quiz-wrap empty-state"><div class="summary-emoji">🎉</div><h1>${g.cat ? `${esc(g.title)} is empty` : 'No mistakes yet'}</h1>
      <p class="muted">${g.cat ? `When you answer a question wrong and pick <b>${MISTAKE_CATS[g.cat].n} · ${esc(MISTAKE_CATS[g.cat].label)}</b>, it shows up here.` : 'Questions you answer wrong show up here.'} They stay here until you press <b>Remove from mistakes</b>.</p><a class="btn btn-primary" href="#/quiz">Back to Quizzes</a></div>`;
  } else if (!qs.length) {
    main = isFav
      ? `<div class="quiz-wrap empty-state"><div class="summary-emoji">⭐</div><h1>No favorite questions yet</h1>
        <p class="muted">Press the star at the top right of a question to add it here.</p><a class="btn btn-primary" href="#/quiz">Back to Quizzes</a></div>`
      : `<div class="quiz-wrap empty-state"><div class="summary-emoji">📭</div><h1>This quiz has no questions yet</h1>
        <p class="muted">You can add questions from the editor.</p><a class="btn btn-primary" href="#/duzenle/${g.id}">${icon('pencil', 16)} Add Question</a></div>`;
  } else if (qid === 'sonuc') {
    S.qid = null;
    main = summaryMain(g, qs);
  } else {
    q = qs.find((x) => x.id === qid);
    if (S.bloom && S.bloom !== qid) S.bloom = null;
    if (!q) return { redirect: `#/quiz/${g.id}/${(qs.find((x) => !isDone(P()[x.id])) || qs[0]).id}` };
    S.qid = q.id;
    main = questionMain(q, qs.indexOf(q) + 1, qs.length);
  }
  return {
    html: shell(sidebar({ mode: 'solve', gid: g.id, qid: q?.id, timer: S.elapsed, qtime: questionTimeInfo(q), special: isMis ? { id: g.id, title: `✗ ${g.title}`, color: MISTAKE_CATS[g.cat]?.color, qs, progress: misSession.progress } : null }), main, isMis ? 'mistakes' : 'solve'),
    mount: (root) => mount(root, g, q, qs),
  };
}

/** Yıldıza basınca sarı yıldız parçacıkları. */
function starBurst(btn) {
  const r = btn.getBoundingClientRect();
  const box = document.createElement('div');
  box.className = 'star-burst';
  box.style.left = `${r.left + r.width / 2}px`;
  box.style.top = `${r.top + r.height / 2}px`;
  const n = 10;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    const ang = (i / n) * Math.PI * 2 + Math.random() * 0.4;
    const dist = 34 + Math.random() * 26;
    s.textContent = i % 3 === 0 ? '✦' : '★';
    s.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
    s.style.setProperty('--dy', `${Math.sin(ang) * dist}px`);
    s.style.setProperty('--rot', `${Math.round(Math.random() * 360 - 180)}deg`);
    s.style.fontSize = `${10 + Math.random() * 10}px`;
    s.style.animationDelay = `${Math.random() * 60}ms`;
    box.appendChild(s);
  }
  const ring = document.createElement('i');
  box.appendChild(ring);
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 900);
}

function mount(root, g, q, qs) {
  clearKeys();
  mountGroupToggles(root);
  // Yeni doğru cevaptan sonra çiçek bahçesi (ve kediler) ekranın altında kalmasın: yumuşakça kaydır
  const gd = root.querySelector('.garden');
  if (gd && S.bloomScroll) {
    S.bloomScroll = false;
    requestAnimationFrame(() => gd.scrollIntoView({ block: 'end', behavior: 'smooth' }));
  }
  const go = (h) => { location.hash = h; };
  const nextRoute = () => {
    const i = qs.indexOf(q);
    return i + 1 < qs.length ? `#/quiz/${g.id}/${qs[i + 1].id}` : `#/quiz/${g.id}/sonuc`;
  };
  const favBtn = root.querySelector('#fav-btn');
  favBtn?.addEventListener('click', () => {
    const on = toggleFavorite(q.id);
    favBtn.classList.toggle('on', on);
    favBtn.setAttribute('aria-pressed', on);
    favBtn.title = on ? 'Remove from favorites' : 'Add to favorites';
    favBtn.innerHTML = STAR(on);
    if (on) { favBtn.classList.remove('pop'); void favBtn.offsetWidth; favBtn.classList.add('pop'); starBurst(favBtn); toast('⭐ Added to favorites', 'ok', 1800); }
    else toast('Removed from favorites', 'info', 1500);
    commit({ silent: true });
    refreshFavSection(root);
  });

  root.querySelector('#mis-btn')?.addEventListener('click', () => {
    removeMistake(q.id);
    if (isMisId(g.id)) misSession.fixed.add(q.id);
    toast('Removed from My Mistakes', 'ok', 1800);
    commit();
  });

  const ta = root.querySelector('#answer');
  const choices = [...root.querySelectorAll('[data-choice]')];
  const select = (v) => {
    if (!q || isDone(P()[q.id])) return;
    S.selected[q.id] = v;
    choices.forEach((c) => { const on = c.dataset.choice === v; c.classList.toggle('selected', on); c.setAttribute('aria-checked', on); });
  };
  choices.forEach((c) => {
    c.addEventListener('click', () => select(c.dataset.choice));
    c.addEventListener('dblclick', () => { select(c.dataset.choice); actions.check(); });
  });

  const actions = {
    check: () => {
      if (q.type === 'output') {
        const val = ta.value;
        if (!val.trim()) { toast('Type the output first', 'warn'); ta.focus(); return; }
        const e = { wrong: 0, ...(P()[q.id] || {}), answer: val };
        if (answersMatch(val, q.expected)) { e.status = 'correct'; e.time = S.qTimes[q.id] || 0; delete S.drafts[q.id]; }
        else { e.status = 'wrong'; e.wrong++; S.shake = q.id; addMistake(q.id); }
        P()[q.id] = e;
      } else {
        const v = S.selected[q.id];
        if (v === undefined) { toast(q.type === 'tf' ? 'Pick True or False' : 'Pick an option', 'warn'); return; }
        const choice = q.type === 'tf' ? v === 'true' : +v;
        P()[q.id] = { status: choice === q.answer ? 'correct' : 'missed', choice, wrong: choice === q.answer ? 0 : 1 };
        if (choice === q.answer) P()[q.id].time = S.qTimes[q.id] || 0;
        if (choice !== q.answer) addMistake(q.id);
        delete S.selected[q.id];
      }
      mascotReact(P()[q.id].status === 'correct'); // sol üstteki kaplumbağa tepki verir
      // Yanlışlar listesi kalıcıdır: soru sadece 'Remove from mistakes' ile çıkar
      const r = P()[q.id];
      if (r.status === 'correct') {
        if (isMisId(g.id)) state.progress[q.id] = { ...r }; // asıl quizde de ✓ olsun
        S.bloom = q.id; S.bloomScroll = true; // cevabın altında çiçek açma animasyonu
      }
      commit();
    },
    skip: () => {
      if (!P()[q.id]) { P()[q.id] = { status: 'skipped', wrong: 0 }; commit({ silent: true }); }
      go(nextRoute());
    },
    next: () => go(nextRoute()),
    reveal: async () => {
      if (!(await confirmDialog({ title: 'Show answer', body: 'If you see the answer, this question counts as wrong. Are you sure?', ok: 'Show' }))) return;
      P()[q.id] = { ...P()[q.id], status: 'revealed', answer: ta.value };
      mascotReact(false);
      addMistake(q.id);
      commit();
    },
    reset: () => { delete P()[q.id]; delete S.drafts[q.id]; delete S.selected[q.id]; delete S.qTimes[q.id]; commit(); },
    restart: () => {
      qs.forEach((x) => { delete P()[x.id]; delete S.drafts[x.id]; delete S.selected[x.id]; delete S.qTimes[x.id]; });
      S.elapsed = 0;
      commit({ silent: true });
      go(`#/quiz/${g.id}/${qs[0].id}`);
    },
  };
  root.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => actions[b.dataset.q]()));
  if (!q) return;
  const done = isDone(P()[q.id]);

  if (ta) {
    ta.addEventListener('input', () => { S.drafts[q.id] = ta.value; });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); done ? actions.next() : actions.check(); }
    });
    if (!ta.readOnly) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
    else root.querySelector('[data-q="next"]')?.focus();
  } else {
    // Şıklı sorular: klavye kısayolları (A–E / 1–5, T/F, Enter)
    root.querySelector('.quiz-wrap').tabIndex = -1;
    root.querySelector(done ? '[data-q="next"]' : '.quiz-wrap')?.focus({ preventScroll: true });
    keyHandler = (e) => {
      if (e.target.closest?.('input,textarea,select') || e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector('.modal-overlay')) return;
      const k = e.key.toUpperCase();
      if (e.key === 'Enter' && e.target.closest?.('a, button:not(.choice):not(#fav-btn)')) return;
      if (e.key === 'Enter') { e.preventDefault(); isDone(P()[q.id]) ? actions.next() : actions.check(); return; }
      if (isDone(P()[q.id])) return;
      if (q.type === 'tf') { if (k === 'T' || k === '1') select('true'); else if (k === 'F' || k === '2') select('false'); return; }
      const i = MC_LETTERS.indexOf(k) >= 0 ? MC_LETTERS.indexOf(k) : +k - 1;
      if (i >= 0 && i < 5 && q.choices[i]?.trim()) select(String(i));
    };
    document.addEventListener('keydown', keyHandler);
  }
}

/** Favori bölümünü sayfayı yeniden çizmeden günceller. */
function refreshFavSection(root) {
  const fresh = document.createElement('div');
  fresh.innerHTML = sidebar({ mode: 'solve', gid: S.groupId, qid: S.qid, timer: S.elapsed });
  const next = fresh.querySelector('.course[data-cid="fav"]');
  const cur = root.querySelector('.course[data-cid="fav"]');
  if (cur && next) cur.replaceWith(next);
  else if (cur) cur.remove();
  else if (next) {
    // Yanlışlarım bölümü ve 'Tümünü Aç/Kapat' butonunun altına yerleştir
    const anchor = root.querySelector('.side-scroll .mis-course') || root.querySelector('.side-scroll .side-tools');
    anchor ? anchor.after(next) : root.querySelector('.side-scroll')?.prepend(next);
  }
  mountGroupToggles(root.querySelector('.course[data-cid="fav"]') || document.createElement('div'));
}
