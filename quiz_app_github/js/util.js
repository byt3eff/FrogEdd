export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const uid = (p = '') => p + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
export const pad = (n) => String(n).padStart(2, '0');
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function fmtClock(sec) {
  sec = Math.max(0, Math.floor(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}
export function fmtDuration(sec) {
  const totalMin = Math.floor(sec / 60);
  const h = Math.floor(totalMin / 60), m = totalMin % 60;
  if (h) return `${h} sa ${m} dk`;
  if (totalMin) return `${m} dk`;
  return `${Math.floor(sec)} sn`;
}
export function dateKey(d = new Date()) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export function parseKey(k) {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export const fmtDateTR = (d) => new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
export const fmtNum = (n) => Math.round(n).toLocaleString('en-US');
export const firstName = (name) => String(name || '').trim().split(/\s+/)[0] || '';

/** Kullanıcı cevabını beklenen çıktıyla karşılaştırır. */
export function normalizeOutput(s) {
  return String(s ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/^>>> ?/gm, '')
    .split('\n').map((l) => l.replace(/\s+$/, ''))
    .join('\n')
    .replace(/^\n+|\n+$/g, '');
}
/** Cevap kontrolü: çıktı birebir aynı olmalı (boşluk, tırnak, büyük/küçük harf).
 *  Yalnızca görünmeyen farklar yok sayılır: satır sonu boşlukları, sondaki boş satırlar ve `>>>` işareti. */
export function answersMatch(given, expected) {
  return normalizeOutput(given) === normalizeOutput(expected);
}

/** Soru/şık metni: HTML kaçışı + `kod` ve **kalın** + satır sonları. */
export function richText(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\n/g, '<br>');
}
