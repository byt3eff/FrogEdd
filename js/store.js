import { SEED } from './seed.js';
import { uid } from './util.js';

const KEY = 'kaplumbaga-quiz:v2';
const OTHER = { id: 'diger', title: 'Other Quizzes' };

/** Soru tipleri: output = kod çıktısı yaz, tf = Doğru/Yanlış, mc = çoktan seçmeli (5 şık). */
export const QTYPES = { output: 'Code output', tf: 'True / False', mc: 'Multiple choice' };
export const MC_LETTERS = ['A', 'B', 'C', 'D', 'E'];

function fresh() {
  const prefersDark = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches;
  return {
    version: 4,
    seedVersion: SEED.version,
    settings: { theme: prefersDark ? 'dark' : 'light' },
    courses: structuredClone(SEED.courses), // ders klasörleri (Selim, Lab...)
    groups: structuredClone(SEED.groups),   // quizler: { id, title, courseId }
    questions: structuredClone(SEED.questions),
    progress: {},   // qid -> { status: 'correct'|'wrong'|'missed'|'skipped'|'revealed', wrong, answer, choice }
    favorites: [],  // favori soru id'leri (eklenme sırasıyla)
    mistakes: [],   // yanlış yapılan sorular: { id, count, at, cat? }
  };
}

export function normalizeQuestion(q) {
  const type = QTYPES[q.type] ? q.type : 'output';
  const out = { id: q.id, groupId: q.groupId, type, difficulty: q.difficulty || 1, code: q.code || '' };
  if (type === 'output') out.expected = q.expected || '';
  else {
    out.prompt = q.prompt || '';
    out.explanation = q.explanation || '';
    if (type === 'tf') out.answer = typeof q.answer === 'boolean' ? q.answer : null;
    else {
      out.choices = Array.from({ length: 5 }, (_, i) => (Array.isArray(q.choices) ? q.choices[i] : '') || '');
      out.answer = Number.isInteger(q.answer) ? q.answer : null;
    }
  }
  return out;
}

function migrate(s) {
  const base = fresh();
  if (!s || typeof s !== 'object' || !Array.isArray(s.questions)) return base;
  const out = {
    version: 4,
    seedVersion: s.seedVersion || 0,
    settings: { theme: s.settings?.theme || base.settings.theme },
    courses: (Array.isArray(s.courses) ? s.courses : []).map((c) => ({ id: c.id, title: c.title })),
    groups: (Array.isArray(s.groups) ? s.groups : []).map((g) => ({ id: g.id, title: g.title, courseId: g.courseId })),
    questions: s.questions.map(normalizeQuestion),
    progress: s.progress && typeof s.progress === 'object' ? s.progress : {},
    favorites: Array.isArray(s.favorites) ? s.favorites : [],
    mistakes: Array.isArray(s.mistakes) ? s.mistakes : mistakesFromProgress(s.progress || {}),
  };
  if (out.seedVersion < SEED.version) upgradeSeed(out);
  const courseIds = new Set(out.courses.map((c) => c.id));
  for (const g of out.groups) {
    if (!courseIds.has(g.courseId)) {
      if (!courseIds.has(OTHER.id)) { out.courses.push({ ...OTHER }); courseIds.add(OTHER.id); }
      g.courseId = OTHER.id;
    }
  }
  const qids = new Set(out.questions.map((q) => q.id));
  out.favorites = out.favorites.filter((id) => qids.has(id));
  out.mistakes = out.mistakes.filter((m) => m && qids.has(m.id));
  return out;
}

/** Eski kayıtlarda yanlışlar listesi yoktu: daha önce yanlış yapılan soruları ilerlemeden çıkar. */
function mistakesFromProgress(progress) {
  return Object.entries(progress)
    .filter(([, e]) => e && (['missed', 'revealed', 'timeout', 'wrong'].includes(e.status) || e.wrong > 0))
    .map(([id, e]) => ({ id, count: Math.max(1, e.wrong || 0), at: 0 }));
}

/** Eski örnek quizleri (hiç değiştirilmemişse) kaldırır, yeni ders quizlerini yerlerine ekler. */
function upgradeSeed(st) {
  const isOldSample = (q) => /^s\d+$/.test(q.id);
  for (const g of [...st.groups]) {
    if (!/^g[1-5]$/.test(g.id)) continue;
    const qs = st.questions.filter((q) => q.groupId === g.id);
    if (qs.every(isOldSample)) {
      qs.forEach((q) => delete st.progress[q.id]);
      st.questions = st.questions.filter((q) => q.groupId !== g.id);
      st.groups = st.groups.filter((x) => x !== g);
    }
  }
  const has = (list, id) => list.some((x) => x.id === id);
  const newCourses = SEED.courses.filter((c) => !has(st.courses, c.id));
  st.courses = [...structuredClone(newCourses), ...st.courses];
  // Yeni quizleri, ders sırasındaki bir önceki quizin hemen arkasına yerleştir
  SEED.groups.forEach((g, i) => {
    if (has(st.groups, g.id)) return;
    let at = st.groups.length;
    for (let j = i - 1; j >= 0; j--) {
      const k = st.groups.findIndex((x) => x.id === SEED.groups[j].id);
      if (k >= 0) { at = k + 1; break; }
    }
    st.groups.splice(at, 0, structuredClone(g));
  });
  st.questions.push(...structuredClone(SEED.questions.filter((q) => !has(st.questions, q.id))));
  // Hazır içeriğin adlarını ve metinlerini yeni sürümle yenile (ilerleme, favoriler, kendi quizlerin kalır)
  const seedCourse = new Map(SEED.courses.map((c) => [c.id, c]));
  const seedGroup = new Map(SEED.groups.map((g) => [g.id, g]));
  const seedQ = new Map(SEED.questions.map((q) => [q.id, q]));
  st.courses.forEach((c) => { if (seedCourse.has(c.id)) c.title = seedCourse.get(c.id).title; if (c.id === OTHER.id) c.title = OTHER.title; });
  st.groups.forEach((g) => { if (seedGroup.has(g.id)) g.title = seedGroup.get(g.id).title; });
  st.questions.forEach((q) => {
    const sq = seedQ.get(q.id);
    if (!sq || sq.type !== q.type) return;
    for (const k of ['prompt', 'choices', 'explanation', 'code', 'expected']) if (k in sq) q[k] = structuredClone(sq[k]);
  });
  st.seedVersion = SEED.version;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY) || localStorage.getItem('kaplumbaga-quiz:v1');
    if (raw) {
      const st = migrate(JSON.parse(raw));
      localStorage.setItem(KEY, JSON.stringify(st));
      return st;
    }
  } catch (e) { console.warn('Could not read saved data', e); }
  return fresh();
}

export let state = load();
const listeners = new Set();
export const subscribe = (fn) => (listeners.add(fn), () => listeners.delete(fn));

/** Kaydeder. silent: arayüzü yeniden çizme. */
export function commit(opts = {}) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('Could not save data', e); }
  listeners.forEach((fn) => fn(opts));
}
export function replaceState(next) { state = migrate(next); commit(); }
export function resetAnswers() { state.progress = {}; state.mistakes = []; commit(); }
export function resetAll() { state = { ...fresh(), settings: state.settings }; commit(); }
export const exportData = () => ({ version: 4, seedVersion: state.seedVersion, courses: state.courses, groups: state.groups, questions: state.questions, progress: state.progress, favorites: state.favorites, mistakes: state.mistakes, settings: state.settings });

// ---- Sorgular ----
export const courseById = (id) => state.courses.find((c) => c.id === id);
export const groupsOf = (cid) => state.groups.filter((g) => g.courseId === cid);
/** Kenar çubuğundaki sırayla tüm quizler (ders ders). */
export const orderedGroups = () => state.courses.flatMap((c) => groupsOf(c.id));
export const groupById = (id) => state.groups.find((g) => g.id === id);
export const questionById = (id) => state.questions.find((q) => q.id === id);
/** Gruptaki tüm sorular (düzenleme için). */
export const questionsOf = (gid) => state.questions.filter((q) => q.groupId === gid);
/** Çözülebilir sorular: gerekli alanları dolu olanlar. */
export const playableOf = (gid) => questionsOf(gid).filter(isComplete);
export function isComplete(q) {
  if (q.type === 'tf') return !!q.prompt.trim() && typeof q.answer === 'boolean';
  if (q.type === 'mc') return !!q.prompt.trim() && Number.isInteger(q.answer) && !!q.choices[q.answer]?.trim() && q.choices.filter((c) => c.trim()).length >= 2;
  return !!(q.code.trim() && q.expected.trim());
}
export const isDone = (e) => !!e && ['correct', 'missed', 'timeout', 'revealed'].includes(e.status);

// ---- Favoriler ----
export const isFavorite = (qid) => state.favorites.includes(qid);
export function toggleFavorite(qid) {
  const on = !isFavorite(qid);
  state.favorites = on ? [...state.favorites, qid] : state.favorites.filter((id) => id !== qid);
  return on;
}
export const favoriteQuestions = () => state.favorites.map(questionById).filter((q) => q && isComplete(q));

// ---- Yanlışlarım ----
export const mistakeOf = (qid) => state.mistakes.find((m) => m.id === qid);
export function addMistake(qid) {
  const m = mistakeOf(qid);
  if (m) { m.count++; m.at = Date.now(); }
  else state.mistakes.push({ id: qid, count: 1, at: Date.now() });
}
export function removeMistake(qid) { state.mistakes = state.mistakes.filter((m) => m.id !== qid); }
/** Yanlış türleri: kullanıcı yanlış yapınca hangisi olduğunu seçer. */
export const MISTAKE_CATS = {
  dikkat: { n: 1, title: 'Careless Mistakes', label: 'Careless slip', hint: 'I misread it / eye slip', color: 'yellow' },
  hatirla: { n: 2, title: "Didn't Remember", label: "Didn't remember", hint: 'I knew it once but forgot', color: 'orange' },
  calis: { n: 3, title: 'Study This Topic', label: 'Need to study', hint: "I couldn't trace the code at all", color: 'red' },
};
export function setMistakeCat(qid, cat) {
  const m = mistakeOf(qid);
  if (m && MISTAKE_CATS[cat]) m.cat = cat;
}
/** Yanlış yapılan sorular, en son yanlış yapılan en üstte. cat verilirse sadece o türdekiler. */
export const mistakeQuestions = (cat) => [...state.mistakes].filter((m) => !cat || m.cat === cat)
  .sort((a, b) => b.at - a.at).map((m) => questionById(m.id)).filter((q) => q && isComplete(q));
export const mistakeCount = (cat) => mistakeQuestions(cat).length;

// ---- Düzenleme ----
export function addCourse(title) {
  const c = { id: uid('c'), title };
  state.courses.push(c);
  return c;
}
export function deleteCourse(id) {
  groupsOf(id).forEach((g) => deleteGroup(g.id));
  state.courses = state.courses.filter((c) => c.id !== id);
}
export function moveCourse(id, dir) {
  const i = state.courses.findIndex((c) => c.id === id), j = i + dir;
  if (j < 0 || j >= state.courses.length) return;
  [state.courses[i], state.courses[j]] = [state.courses[j], state.courses[i]];
}
export function addGroup(title, courseId) {
  const g = { id: uid('g'), title, courseId };
  state.groups.push(g);
  return g;
}
export function addQuestion(gid, type = 'output') {
  const q = normalizeQuestion({ id: uid('q'), groupId: gid, type });
  state.questions.push(q);
  return q;
}
export function deleteQuestion(id) {
  state.questions = state.questions.filter((q) => q.id !== id);
  state.favorites = state.favorites.filter((x) => x !== id);
  removeMistake(id);
  delete state.progress[id];
}
export function deleteGroup(id) {
  questionsOf(id).forEach((q) => deleteQuestion(q.id));
  state.groups = state.groups.filter((g) => g.id !== id);
}
/** Soruyu grubu içinde bir yukarı (-1) / aşağı (+1) taşır. */
export function moveQuestion(id, dir) {
  const q = questionById(id);
  const list = questionsOf(q.groupId);
  const other = list[list.indexOf(q) + dir];
  if (!other) return;
  const a = state.questions.indexOf(q), b = state.questions.indexOf(other);
  [state.questions[a], state.questions[b]] = [state.questions[b], state.questions[a]];
}
/** Quizi kendi dersi içinde bir yukarı/aşağı taşır. */
export function moveGroup(id, dir) {
  const g = groupById(id);
  const list = groupsOf(g.courseId);
  const other = list[list.indexOf(g) + dir];
  if (!other) return;
  const a = state.groups.indexOf(g), b = state.groups.indexOf(other);
  [state.groups[a], state.groups[b]] = [state.groups[b], state.groups[a]];
}
