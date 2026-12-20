import { esc } from './util.js';
import { icon } from './icons.js';

function host(id) {
  let el = document.getElementById(id);
  if (!el) { el = document.createElement('div'); el.id = id; document.body.appendChild(el); }
  return el;
}

export function toast(msg, type = 'info', ms = 2800) {
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.innerHTML = msg;
  host('toasts').appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, ms);
}

/** Basit modal. actions: [{label, value, cls}] — tıklanan değerle çözülür (Esc/dışarı: null). */
export function modal({ title, body = '', actions = [{ label: 'OK', value: true, cls: 'btn-primary' }], wide = false, onMount }) {
  return new Promise((resolve) => {
    const ov = document.createElement('div');
    ov.className = 'modal-overlay';
    ov.innerHTML = `<div class="modal ${wide ? 'modal-wide' : ''}" role="dialog" aria-modal="true">
      <div class="modal-head"><h3>${esc(title)}</h3><button class="icon-btn" data-close aria-label="Close">${icon('x', 18)}</button></div>
      <div class="modal-body">${body}</div>
      <div class="modal-actions">${actions.map((a, i) => `<button class="btn ${a.cls || ''}" data-i="${i}">${esc(a.label)}</button>`).join('')}</div>
    </div>`;
    const done = (v) => { document.removeEventListener('keydown', onKey, true); ov.classList.remove('show'); setTimeout(() => ov.remove(), 150); resolve(v); };
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); done(null); } };
    ov.addEventListener('mousedown', (e) => { if (e.target === ov) done(null); });
    ov.querySelector('[data-close]').onclick = () => done(null);
    ov.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => {
      const a = actions[+b.dataset.i];
      done(typeof a.value === 'function' ? a.value(ov) : a.value);
    }));
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('show'));
    onMount?.(ov);
    (ov.querySelector('input,textarea,select') || ov.querySelector('.btn-primary,.btn-danger'))?.focus();
  });
}

export const confirmDialog = ({ title, body, ok = 'Yes', danger = false }) =>
  modal({ title, body: `<p>${body}</p>`, actions: [{ label: 'Cancel', value: false }, { label: ok, value: true, cls: danger ? 'btn-danger' : 'btn-primary' }] });

export function downloadFile(name, text, type = 'application/json') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export function pickFile(accept = '.json,application/json') {
  return new Promise((resolve) => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = accept;
    inp.onchange = () => { const f = inp.files[0]; if (!f) return resolve(null); f.text().then(resolve); };
    inp.click();
  });
}
