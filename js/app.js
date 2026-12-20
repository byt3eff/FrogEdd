import { state, subscribe } from './store.js';
import { applyTheme, mountChrome } from './layout.js';
import { renderQuiz, quizTick, leaveQuiz, defaultQuizRoute } from './views/quiz.js';
import { renderEditor, flushPendingSave } from './views/editor.js';
import { renderSettings } from './views/settings.js';

const root = document.getElementById('app');
let current = { a: null, b: null, hash: null };

function resolve(a, b, c) {
  switch (a) {
    case 'quiz': return b ? renderQuiz(b, c) : { redirect: defaultQuizRoute() };
    case 'duzenle': return renderEditor(b, c);
    case 'ayarlar': return renderSettings();
    default: return { redirect: defaultQuizRoute() };
  }
}

function render() {
  flushPendingSave();
  const [a, b, c] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (a !== 'quiz') leaveQuiz();
  const view = resolve(a, b, c);
  if (view.redirect) { location.replace(view.redirect); return; }
  const same = current.hash === location.hash;
  const scroll = same ? root.querySelector('.main')?.scrollTop || 0 : 0;
  const sideScroll = root.querySelector('.side-scroll')?.scrollTop || 0;
  root.innerHTML = view.html;
  mountChrome(root);
  view.mount?.(root);
  const main = root.querySelector('.main');
  if (main) main.scrollTop = scroll;
  const side = root.querySelector('.side-scroll');
  // Aynı quizdeyken kenar çubuğu konumunu koru; başka quize geçince aktif soru görünsün
  if (side && current.a === a && current.b === b) side.scrollTop = sideScroll;
  else root.querySelector('.q-link.active')?.scrollIntoView({ block: 'center' });
  current = { a, b, hash: location.hash };
}

setInterval(() => {
  if (current.a === 'quiz' && document.visibilityState === 'visible') quizTick();
}, 1000);

window.addEventListener('pagehide', flushPendingSave);
window.addEventListener('beforeunload', flushPendingSave);

subscribe((opts) => { if (!opts.silent) { applyTheme(); render(); } });
window.addEventListener('hashchange', render);

applyTheme();
render();
