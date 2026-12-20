// Satır numaralı, sözdizimi renklendirmeli hafif kod editörü (textarea + üst üste pre).
import { highlight } from './highlight.js';

function insert(ta, text) {
  ta.focus();
  const pos = ta.selectionStart + text.length;
  const ok = text ? document.execCommand('insertText', false, text) : document.execCommand('delete');
  if (!ok) {
    ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end');
    ta.dispatchEvent(new Event('input'));
  }
  ta.setSelectionRange(pos, pos);
}

export function mountEditor(root, { value = '', onChange, minLines = 4 } = {}) {
  root.classList.add('editor');
  root.innerHTML = `<div class="ed-gutter"></div><div class="ed-body"><pre class="ed-hl" aria-hidden="true"></pre><textarea class="ed-input" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="Python kodu"></textarea></div>`;
  const ta = root.querySelector('textarea'), pre = root.querySelector('pre'), gutter = root.querySelector('.ed-gutter');
  ta.value = value;
  const sync = () => {
    pre.innerHTML = highlight(ta.value) + '\n';
    const n = Math.max(ta.value.split('\n').length, minLines);
    gutter.innerHTML = Array.from({ length: n }, (_, i) => `<div>${i + 1}</div>`).join('');
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';
    pre.scrollLeft = ta.scrollLeft;
  };
  ta.addEventListener('input', () => { sync(); onChange?.(ta.value); });
  ta.addEventListener('scroll', () => { pre.scrollLeft = ta.scrollLeft; });
  ta.addEventListener('keydown', (e) => {
    const { selectionStart: s, value: v } = ta;
    if (e.key === 'Tab' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      if (e.shiftKey) {
        const ls = v.lastIndexOf('\n', s - 1) + 1;
        const m = v.slice(ls).match(/^ {1,4}/);
        if (m) { ta.setSelectionRange(ls, ls + m[0].length); insert(ta, ''); }
      } else insert(ta, '    ');
    } else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      const line = v.slice(v.lastIndexOf('\n', s - 1) + 1, s);
      let ind = line.match(/^\s*/)[0];
      if (/:\s*$/.test(line)) ind += '    ';
      insert(ta, '\n' + ind);
    } else if (e.key === 'Backspace' && ta.selectionStart === ta.selectionEnd) {
      const ls = v.lastIndexOf('\n', s - 1) + 1;
      const before = v.slice(ls, s);
      if (before.length && /^ +$/.test(before) && before.length % 4 === 0) {
        e.preventDefault(); ta.setSelectionRange(s - 4, s); insert(ta, '');
      }
    }
  });
  sync();
  return {
    get value() { return ta.value; },
    set value(v) { ta.value = v; sync(); },
    focus() { ta.focus(); },
    textarea: ta,
  };
}
