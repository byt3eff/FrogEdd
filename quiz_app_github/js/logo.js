// Çimen şeridi + kurbağa logosu. Kurbağa son cevaba göre tepki verir: doğru → sineği yer, yanlış → ıskalar.

/** Son cevabın durumu: mood ifade olarak kalır, pulse bir kez animasyon oynatır. */
export const mascot = { mood: 'neutral', pulse: null };
export function mascotReact(ok) {
  mascot.mood = ok ? 'happy' : 'sad';
  mascot.pulse = ok ? 'correct' : 'wrong';
}

function grass() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  // Kavisli bir çimen yaprağı: tabandan hafif eğilerek yükselir
  const blade = (x, h, lean) => `M${x.toFixed(1)} 45 q${(lean * 0.3).toFixed(1)} -${(h * 0.6).toFixed(1)} ${lean.toFixed(1)} -${h.toFixed(1)} `;
  const layer = (step, minH, varH, tallP, tallH, maxLean) => {
    let d = '';
    for (let x = 1; x < 186; x += step[0] + rnd() * step[1]) {
      const h = minH + rnd() * (rnd() > tallP ? tallH : varH);
      d += blade(x, h, (rnd() - 0.5) * maxLean);
      if (rnd() > 0.6) d += blade(x + 0.8, h * (0.55 + rnd() * 0.3), 1 + rnd() * 2.5); // yan yaprak
    }
    return d;
  };
  const back = layer([1.6, 1.8], 6, 8, 0.8, 14, 5);   // arkadaki uzun, açık yeşil sıra
  const front = layer([1.3, 1.6], 3, 6, 0.88, 9, 4);  // öndeki kısa, koyu yeşil sıra
  // Küçük çiçekler ve yonca
  const flowers = [[22, 34, '#fde047'], [61, 36, '#f9a8d4'], [97, 33, '#fde047'], [128, 37, '#ffffff'], [158, 34, '#f9a8d4']]
    .map(([x, y, c]) => `<g class="m-flower"><path d="M${x} 45 q-0.6 -${(45 - y) / 2} 0 -${45 - y}" stroke="#4a9b3a" stroke-width="0.9" fill="none"/>`
      + [0, 72, 144, 216, 288].map((a) => `<circle cx="${(x + 1.6 * Math.cos(a * Math.PI / 180)).toFixed(2)}" cy="${(y + 1.6 * Math.sin(a * Math.PI / 180)).toFixed(2)}" r="1.25" fill="${c}"/>`).join('')
      + `<circle cx="${x}" cy="${y}" r="0.9" fill="#f59e0b"/></g>`).join('');
  return `<g class="m-grass">
    <path d="M0 45.2 H186" stroke="#6fbf4a" stroke-width="1.6" stroke-linecap="round" class="m-soil"/>
    <path class="m-g-back" d="${back}" stroke-width="1.2" stroke-linecap="round" fill="none"/>
    ${flowers}
    <path class="m-g-front" d="${front}" stroke-width="1.4" stroke-linecap="round" fill="none"/>
  </g>`;
}

// Kurbağa (sola, sineğe bakar). Yerel koordinatlar: translate(186 4), zemin y=41.
const MOUTH = {
  neutral: '<path d="M3 21 q9 5.5 19 1" stroke="#2d6b2a" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
  happy: '<path d="M2.6 20.4 q9.4 9 19.6 1.2 q-9.6 3.2 -19.6 -1.2z" fill="#2d6b2a"/><path d="M7 23.4 q4 2.6 8 .6" stroke="#ff8fa6" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
  sad: '<path d="M4 23.4 q8 -3.6 17 0" stroke="#2d6b2a" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
};
const EYE = {
  neutral: '<circle cx="9" cy="9" r="4.4" fill="#fff"/><circle cx="23" cy="8" r="4.4" fill="#fff"/><circle cx="7.6" cy="9.4" r="2.2" fill="#1a1a1a"/><circle cx="21.6" cy="8.4" r="2.2" fill="#1a1a1a"/><circle cx="7" cy="8.6" r=".7" fill="#fff"/><circle cx="21" cy="7.6" r=".7" fill="#fff"/>',
  happy: '<path d="M5.4 10 q3.6 -4.4 7.2 0 M19.4 9 q3.6 -4.4 7.2 0" stroke="#1a1a1a" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
  sad: '<circle cx="9" cy="9.4" r="4.4" fill="#fff"/><circle cx="23" cy="8.4" r="4.4" fill="#fff"/><circle cx="8" cy="10.6" r="2.1" fill="#1a1a1a"/><circle cx="22" cy="9.6" r="2.1" fill="#1a1a1a"/><path d="M4.4 7.4 q4.6 -1.4 9.2 1.2 M18.4 6.4 q4.6 -1.4 9.2 1.2" stroke="#2d6b2a" stroke-width="1.3" fill="#5cbf4e" stroke-linecap="round"/>',
};

function frog(mood) {
  return `
<g class="m-turtle"><g transform="translate(186 4)"><g class="m-frog">
  <ellipse cx="38" cy="31" rx="10.5" ry="8.5" fill="#3f9e45"/>
  <ellipse cx="34" cy="40" rx="9.5" ry="2.5" fill="#378c3c"/>
  <ellipse cx="25" cy="27" rx="17" ry="12.5" fill="#5cbf4e"/>
  <ellipse cx="18" cy="32" rx="10" ry="7.5" fill="#d4f0b0"/>
  <ellipse cx="12" cy="39.6" rx="4.2" ry="2" fill="#4aa646"/><ellipse cx="22" cy="40.2" rx="4.2" ry="2" fill="#4aa646"/>
  <ellipse cx="16" cy="18" rx="15" ry="9.6" fill="#5cbf4e"/>
  <circle cx="9" cy="9" r="6.2" fill="#5cbf4e"/><circle cx="23" cy="8" r="6.2" fill="#5cbf4e"/>
  <circle cx="30" cy="22" r="1.6" fill="#3f9e45" opacity=".7"/><circle cx="34" cy="27" r="1.2" fill="#3f9e45" opacity=".7"/><circle cx="27" cy="16" r="1.1" fill="#3f9e45" opacity=".6"/>
  <g class="m-head">
    ${EYE[mood] || EYE.neutral}
    ${MOUTH[mood] || MOUTH.neutral}
    <circle cx="4" cy="14.4" r=".55" fill="#2d6b2a"/><circle cx="6.4" cy="14" r=".55" fill="#2d6b2a"/>
    <ellipse cx="22.5" cy="20" rx="2.2" ry="1.4" fill="#ff9bb0" opacity="${mood === 'happy' ? '.95' : '.6'}"/>
  </g>
</g></g></g>
<path class="m-tongue" d="M189.5 25 Q174 13 158 14" pathLength="1" stroke="#f472b6" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<g transform="translate(158 14)"><g class="m-fly">
  <ellipse class="m-wing" cx="0.6" cy="-2.2" rx="2.3" ry="1.4" fill="#e0f2fe" stroke="#93c5fd" stroke-width=".3" opacity=".9"/>
  <ellipse class="m-wing m-wing2" cx="2.2" cy="-1.8" rx="2" ry="1.2" fill="#e0f2fe" stroke="#93c5fd" stroke-width=".3" opacity=".8"/>
  <ellipse cx="0.8" cy="0" rx="2.4" ry="1.6" fill="#374151"/><circle cx="-1.6" cy="-0.2" r="1.25" fill="#1f2937"/><circle cx="-2" cy="-0.5" r=".45" fill="#ef4444"/>
</g></g>
<g class="m-fx m-yay" transform="translate(188 -3)">
  <text x="-2" y="-1" font-size="9" fill="#22c55e">✦</text>
  <text x="14" y="-6" font-size="11" fill="#facc15">★</text>
  <text x="32" y="-2" font-size="8" fill="#22c55e">✦</text>
</g>
<g class="m-fx m-oops"><g transform="translate(188 -9)">
  <g class="m-cloud"><ellipse cx="12" cy="-3" rx="7" ry="4.2" fill="#9ca3af"/><ellipse cx="18" cy="-5" rx="6" ry="4.6" fill="#9ca3af"/><ellipse cx="23" cy="-2.5" rx="5" ry="3.6" fill="#9ca3af"/></g>
  <path class="m-drop" d="M15 3 q-2 3 0 4 q2 -1 0 -4z" fill="#60a5fa"/>
  <path class="m-drop m-drop2" d="M21 3 q-2 3 0 4 q2 -1 0 -4z" fill="#60a5fa"/>
</g></g>`;
}

export const logo = (mood = mascot.mood) =>
  `<svg class="logo-svg mood-${mood}" viewBox="0 0 240 46" overflow="visible" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Frog Quiz">${grass()}${frog(mood)}</svg>`;
export const LOGO = logo('neutral');

/** Sayfa çizildikten sonra: bekleyen tepki varsa animasyonu bir kez oynat. */
export function playMascot(root) {
  const brand = root.querySelector('.brand');
  if (!brand || !mascot.pulse) return;
  const cls = `pulse-${mascot.pulse}`;
  mascot.pulse = null;
  brand.classList.remove('pulse-correct', 'pulse-wrong', 'pulse-eat');
  void brand.offsetWidth;
  brand.classList.add(cls);
  setTimeout(() => brand.classList.remove(cls), 1600);
}

/** Kurbağaya (ya da sineğe) tıklayınca: sayfa değişmez, kurbağa sineği yer. */
export function bindMascotClick(root) {
  const brand = root.querySelector('.brand');
  brand?.addEventListener('click', (e) => {
    if (!e.target.closest?.('.m-turtle, .m-fly, .m-tongue')) return; // logonun geri kalanı ana sayfaya gider
    e.preventDefault();
    clearTimeout(brand._eatT);
    brand.classList.remove('pulse-correct', 'pulse-wrong', 'pulse-eat');
    void brand.offsetWidth;
    brand.classList.add('pulse-eat');
    brand._eatT = setTimeout(() => brand.classList.remove('pulse-eat'), 1600);
  });
}
