import { esc } from './util.js';

const KW = new Set('and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'.split(' '));
const CONST = new Set(['True', 'False', 'None']);
const BUILTIN = new Set('print len range int str float list dict set tuple bool sum min max abs round sorted reversed enumerate zip map filter input open type isinstance any all super object repr chr ord iter next format divmod pow hash id round'.split(' '));
const TOKEN = /(#[^\n]*)|([rRbBfFuU]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|([A-Za-z_À-ɏ][\wÀ-ɏ]*)|(\n)|([ \t]+)|(.)/g;

/** Python kodunu renklendirilmiş HTML'e çevirir. */
export function highlight(code) {
  let out = '', m, expectName = false, inParams = false, depth = 0;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(code))) {
    const [t, com, str, num, ident, nl, ws, other] = m;
    if (com) out += `<span class="t-com">${esc(com)}</span>`;
    else if (str) out += str.split('\n').map((p) => `<span class="t-str">${esc(p)}</span>`).join('\n');
    else if (num) out += `<span class="t-num">${num}</span>`;
    else if (ident) {
      let cls = '';
      if (expectName) { cls = 't-fn'; expectName = false; }
      else if (KW.has(ident)) { cls = 't-kw'; if (ident === 'def' || ident === 'class') expectName = true; }
      else if (CONST.has(ident)) cls = 't-num';
      else if (inParams && depth === 1) cls = 't-param';
      else if (ident === 'self') cls = 't-param';
      else if (BUILTIN.has(ident)) cls = 't-bi';
      out += cls ? `<span class="${cls}">${ident}</span>` : ident;
    } else if (nl || ws) out += t;
    else {
      if (other === '(') { depth++; if (out.endsWith('</span>') && /t-fn">[^<]*<\/span>$/.test(out)) inParams = true; }
      else if (other === ')') { depth--; if (depth <= 0) { depth = 0; inParams = false; } }
      const op = /[+\-*/%=<>!&|^~@]/.test(other);
      out += op ? `<span class="t-op">${esc(other)}</span>` : esc(other);
    }
  }
  return out;
}

/** Satır numaralı salt-okunur kod bloğu. */
export function codeBlock(code) {
  const lines = highlight(code).split('\n');
  return `<div class="codeblock"><table><tbody>${lines.map((l, i) => `<tr><td class="ln">${i + 1}</td><td class="lc">${l || ' '}</td></tr>`).join('')}</tbody></table></div>`;
}
