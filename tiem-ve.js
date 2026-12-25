// Hình vẽ 2D của màn hình cửa hàng: món hàng và nhân vật, tự vẽ bằng SVG.
{
const K = '#4a2433', st = `stroke="${K}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
// tô bóng: mỗi màu thành một dải chuyển sáng ở trên, sậm ở dưới; viền là chính màu đó pha đậm
const rgb = h => (h = h.slice(1), h.length === 3 ? [...h].map(x => x + x).join('') : h).match(/../g).map(x => parseInt(x, 16)), pha = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('') };
const NS = 'http://www.w3.org/2000/svg', DEF = document.createElementNS(NS, 'svg'), co = {}, dac = f => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(f); DEF.setAttribute('style', 'position:absolute;width:0;height:0'); DEF.setAttribute('aria-hidden', 'true'); document.body.append(DEF);
const to = f => { if (!dac(f)) return f; const id = 'to' + f.slice(1); if (!co[id]) { co[id] = 1; DEF.insertAdjacentHTML('beforeend', `<linearGradient id="${id}" x1=".2" y1="0" x2=".5" y2="1"><stop stop-color="${pha(f, '#fff3cf', .26)}"/><stop offset=".5" stop-color="${f}"/><stop offset="1" stop-color="${pha(f, '#6b1f52', .2)}"/></linearGradient>`) } return `url(#${id})` };
const vien = f => dac(f) ? `stroke="${pha(f, '#4a1733', .5)}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"` : f === 'none' ? st : '';
const p = (d, f = 'none', x = '') => `<path d="${d}" fill="${to(f)}" ${vien(f)} ${x}/>`, c = (x, y, r, f, s = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${s ? to(f) : f}" ${s ? vien(f) : ''}/>`;
const e = (x, y, a, b, f, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${s ? to(f) : f}" ${s ? vien(f) : ''}/>`, r = (x, y, w, h, q, f, s = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${s ? to(f) : f}" ${s ? vien(f) : ''}/>`;
const shine = d => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>`;
const flower = f => p('M32 58V32', 'none') + p('M32 50q-12 0-14-10 12 0 14 10', '#5fa052') + p('M32 46q12 0 14-10-12 0-14 10', '#5fa052') + [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a} 32 21)">${e(32, 11, 6.5, 8, f)}</g>`).join('') + c(32, 21, 5.5, '#f0b429');
const cup = (f, top = '') => p('M16 20h32l-4 36q-.4 3-3 3H23q-2.600 0-3-3z', f) + r(13, 14, 38, 8, 3, '#fff') + top;
const mug = f => p('M44 28q13-2 12 9-1 10-14 9', 'none') + p('M12 24h34v20q0 12-12 12H24q-12 0-12-12z', '#fff') + e(29, 25, 17, 5, f) + p('M23 14q-3-4 0-8M33 14q-3-4 0-8');
const bag = f => p('M23 16q0-9 9-9t9 9', 'none') + r(13, 14, 38, 44, 12, f) + r(18, 34, 28, 18, 5, '#fff3') + p('M18 34h28M32 34v5') + shine('M19 24q1-5 6-6');
const ICON = {
  苹果: p('M32 20c-6-6-21-4-21 13 0 14 10 26 16 26 3 0 3-2 5-2s2 2 5 2c6 0 16-12 16-26 0-17-15-19-21-13z', '#d8342f') + p('M32 20q-1-8 3-13') + p('M35 12q8-7 14-2-5 8-14 2', '#5fa052') + shine('M17 32q0-7 5-9'),
  香蕉: p('M14 10q3-3 6 0c0 16 10 30 34 32q4 3 1 7C31 60 9 41 14 10z', '#f3cd3a') + p('M17 22q6 22 32 26', 'none', 'stroke-opacity=".45"') + p('M14 10q3-3 6 0l0 5h-6z', '#7a5a2a'),
  西瓜: p('M6 22h52c0 18-12 30-26 30S6 40 6 22z', '#3f8f4a') + p('M12 22h40c0 13-9 22-20 22s-20-9-20-22z', '#ef5a55') + [[24, 29], [33, 35], [41, 28]].map(a => e(a[0], a[1], 1.6, 2.6, K, 0)).join(''),
  葡萄: [[20, 24], [32, 24], [44, 24], [26, 35], [38, 35], [32, 46]].map(a => c(a[0], a[1], 7.5, '#7a4aa0')).join('') + p('M32 17V7') + p('M33 13q9-9 17-3-6 9-17 3', '#5fa052') + shine('M17 22q1-3 4-3'),
  蛋糕: p('M10 34h44v18q0 5-5 5H15q-5 0-5-5z', '#fbe6c8') + p('M10 34q0-9 9-9h26q9 0 9 9v4q-4 5-7 0-4 6-8 0-3 6-7 0-4 6-8 0-4 5-7 0-4 4-7-0z', '#f4a3b5') + p('M32 25v-9') + c(32, 13, 4.500, '#d8342f') + p('M12 48h40', 'none', 'stroke-opacity=".4"'),
  面包: p('M10 52V34C2 24 10 12 22 14q10-6 20 0c12-2 20 10 12 20v18q0 4-4 4H14q-4 0-4-4z', '#d79a52') + p('M17 48V33q-6-8 5-11 10-6 20 0 11 3 5 11v15z', '#f6d9a5'),
  鸡蛋: e(24, 38, 13, 17, '#f7e3c6') + e(43, 42, 11, 14, '#ecc79c') + shine('M17 34q1-7 5-9'),
  牛奶: p('M18 24l6-12h16l6 12v30q0 4-4 4H22q-4 0-4-4z', '#fff') + p('M18 24h28M24 12h16v-5H24z', '#4d8fcf') + p('M18 34h28v14H18z', '#4d8fcf') + `<text x="32" y="45" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">奶</text>`,
  红花: flower('#e0403f'), 白花: flower('#fff'), 黄花: flower('#f7d047'),
  小树: p('M20 44h24l-3 14H23z', '#c9743f') + p('M32 44V30', 'none') + c(32, 17, 12, '#5fa052') + c(21, 27, 9, '#74b562') + c(43, 27, 9, '#74b562'),
  咖啡: mug('#6b3f26'), 茶: mug('#c98a2e') + e(29, 41, 7, 3.5, '#5fa052'),
  奶茶: p('M36 16L42 3', 'none') + cup('#d9a878', [[24, 50], [31, 53], [38, 50], [28, 45], [35, 45]].map(a => c(a[0], a[1], 2.6, K, 0)).join('')),
  书: p('M12 12q0-4 4-4h34v42H16q-4 0-4 4z', '#c8383a') + p('M50 50v7H16q-4 0-4-3.500t4-3.500z', '#fff') + r(22, 17, 20, 10, 2, '#f7d047'),
  本子: r(14, 8, 38, 49, 5, '#4d8fcf') + p('M22 8v49') + p('M29 20h16M29 28h16M29 36h10') + [15, 26, 37, 48].map(y => p(`M10 ${y}h7`)).join(''),
  笔: `<g transform="rotate(40 32 32)">${r(26, 4, 12, 40, 3, '#3a6ea8') + p('M26 44h12l-6 14z', '#f6d9a5') + p('M38 10h5v16') + r(26, 38, 12, 6, 0, '#f7d047')}</g>`,
  书包: bag('#e0a92e'),
  饺子: p('M6 42c2-20 18-28 27-27 14 1 25 13 25 27q0 6-7 6H13q-7 0-7-6z', '#f8ecd2') + p('M10 34q5-1 6-7 6 1 8-6 6 2 9-3 5 5 10 3 1 6 7 7 0 5 5 7'),
  包子: p('M7 44q0-24 25-28 25 4 25 28 0 9-9 9H16q-9 0-9-9z', '#fffaf0') + p('M32 16q-2 9-12 14M32 16q2 9 12 14M32 16v16') + e(32, 15, 4, 3, '#f1e0c0'),
  鱼: p('M42 32q8-12 17-11-5 11 0 22-9 1-17-11z', '#6d93ad') + p('M4 33q14-19 32-13 7 4 10 12-4 9-11 12Q18 50 4 33z', '#8fb4c9') + c(15, 30, 2.6, K, 0) + p('M24 22q6 10 0 22M32 28q3 5 0 9'),
  水: p('M26 6h12v8q8 5 8 14v25q0 5-5 5H23q-5 0-5-5V28q0-9 8-14z', '#c9ebf7') + r(18, 32, 28, 13, 0, '#4d8fcf') + r(25, 4, 14, 7, 2, '#3a6ea8'),
  杯子: p('M44 24q13-1 12 10t-13 9', 'none') + p('M12 16h34v32q0 9-9 9H21q-9 0-9-9z', '#e0708b') + p('M29 44q-9-6-9-11 0-4 4-4 3 0 5 3 2-3 5-3 4 0 4 4 0 5-9 11z', '#fff'),
  椅子: p('M16 6h30v26H16z', '#c98a52') + p('M24 6v26M38 6v26') + p('M12 32h40v8H12z', '#a86a38') + p('M16 40v18M48 40v18'),
  衣服: p('M22 9q10 8 20 0l16 10-7 13-7-4v29H20V28l-7 4-7-13z', '#d8342f') + p('M22 9q10 12 20 0', '#fff'),
  裤子: p('M16 8h32l5 49H38l-6-30-6 30H11z', '#3f5f94') + p('M16 16h32M32 16v11'),
  橙子: c(32, 36, 21, '#f39a2b') + p('M32 16q0-5 3-9') + p('M35 13q8-7 14-2-5 8-14 2', '#5fa052') + shine('M18 33q1-8 8-11') + [[36, 44], [42, 36], [30, 48]].map(a => c(a[0], a[1], 1.2, '#a85c10', 0)).join(''),
  梨: p('M32 14c7 0 8 7 9 14 2 6 9 9 9 18 0 9-8 13-18 13s-18-4-18-13c0-9 7-12 9-18 1-7 2-14 9-14z', '#cfd84a') + p('M32 14q0-5 4-9') + p('M35 10q8-6 13-1-6 7-13 1', '#5fa052') + shine('M21 44q0-6 5-9'),
  草莓: p('M32 58C18 50 10 36 13 25c3-8 13-8 19-5 6-3 16-3 19 5 3 11-5 25-19 33z', '#e0403f') + p('M32 22q-10 4-15-4 8-6 15-2 7-4 15 2-5 8-15 4z', '#5fa052') + p('M32 16V8') + [[23, 32], [33, 31], [42, 33], [28, 41], [38, 42], [33, 50]].map(a => e(a[0], a[1], 1.4, 2.2, '#ffe08a', 0)).join(''),
  果汁: p('M36 14l4-10h8', 'none') + p('M16 16h32v38q0 4-4 4H20q-4 0-4-4z', '#f7b23b') + r(16, 14, 32, 9, 2, '#5fa052') + c(32, 40, 10, '#f39a2b') + p('M32 30v20M22 40h20', 'none', 'stroke-opacity=".4"'),
  巧克力: `<g transform="rotate(-8 32 32)">${r(12, 8, 40, 48, 4, '#6b3f26')}${p('M12 32h40v24H12z', '#c8383a')}${p('M25 8v24M39 8v24M12 20h40', 'none', 'stroke-opacity=".5"')}${r(20, 39, 24, 9, 3, '#ffe3a3')}</g>`,
  饼干: c(32, 32, 24, '#dca35c') + [[22, 24], [38, 20], [44, 34], [30, 35], [22, 42], [38, 46]].map(a => c(a[0], a[1], 3.2, '#5b3521', 0)).join('') + shine('M13 28q3-9 10-13'),
  冰淇淋: p('M19 32l13 28 13-28z', '#dfa45a') + p('M24 42l14 0M22 36l14 12M42 36L28 48', 'none', 'stroke-opacity=".45"') + p('M14 32q-3-10 6-12 1-12 12-12t12 12q9 2 6 12-4 5-9 1-4 5-9 1-5 4-9-1-5 3-9-1z', '#f8b9c9') + c(32, 8, 4, '#d8342f'),
  糖: p('M20 32L6 20q-4 12 0 24zM44 32l14-12q4 12 0 24z', '#f7d047') + c(32, 32, 14, '#ef7a9a') + p('M24 24q8 8 0 16M34 20q8 12 0 24', 'none', 'style="stroke:#fff"'),
  花瓶: [[32, 12, '#ef5a55'], [18, 19, '#f7d047'], [46, 19, '#f4a3b5']].map(a => p(`M32 38L${a[0]} ${a[1]}`) + c(a[0], a[1], 7, a[2]) + c(a[0], a[1], 2.4, '#fff', 0)).join('') + p('M25 34h14l-2 6q9 5 7 13-1 7-8 7h-8q-7 0-8-7-2-8 7-13z', '#4d8fcf') + p('M21 50q11 5 22 0'),
  雨伞: p('M32 8v42q0 8 7 8t7-7', 'none') + p('M4 34Q8 10 32 9q24 1 28 25-5-5-9 0-5-6-10 0-4-6-9 0-5-6-9 0-5-6-10 0-4-5-9 0z', '#7a4aa0') + p('M23 34q0-16 9-25 9 9 9 25', 'none', 'stroke-opacity=".5"'),
  帽子: p('M12 40q0-26 20-26t20 26z', '#3f8f4a') + p('M12 40q20-8 40 0 10 2 9 8-28-6-58 0 0-6 9-8z', '#2f6f3a') + c(32, 13, 3.5, '#f7d047'),
  绿茶: p('M26 6h12v8q8 5 8 14v25q0 5-5 5H23q-5 0-5-5V28q0-9 8-14z', '#bcd96a') + r(18, 32, 28, 15, 0, '#3f8f4a') + r(25, 4, 14, 7, 2, '#fff') + `<text x="32" y="44" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">茶</text>`,
  铅笔: `<g transform="rotate(42 32 32)">${r(25, 10, 14, 34, 0, '#f7c531')}${p('M25 44h14l-7 15z', '#f6d9a5')}${p('M30 54h4l-2 5z', K)}${r(25, 3, 14, 8, 3, '#ef7a9a')}${p('M30 11v33M34 11v33', 'none', 'stroke-opacity=".35"')}</g>`,
  地图: p('M6 14l17-6 18 6 17-6v42l-17 6-18-6-17 6z', '#fff3d6') + p('M23 8v42M41 14v42') + p('M10 40q8-12 18-6t20-14', 'none', 'style="stroke:#d8342f;stroke-dasharray:4 5"') + c(48, 20, 4, '#d8342f'),
  报纸: r(8, 10, 42, 46, 3, '#f7f3ea') + p('M50 20h6v32q0 4-4 4h-6', '#e4ddcd') + r(14, 16, 30, 8, 1, '#5a5f6b') + p('M14 31h12M14 38h12M14 45h12M32 31h12M32 38h12M32 45h12'),
  面条: p('M40 22L58 4M46 24L62 10') + p('M14 30q4-9 9-1 5-9 9 0 5-9 9 0 5-9 9 1z', '#f6d98a') + p('M6 30h52q0 24-18 27H24Q6 54 6 30z', '#d8342f') + p('M14 40q18 8 36 0', 'none', 'style="stroke:#ffe3a3"'),
  米饭: p('M12 32q2-20 20-20t20 20z', '#fff') + [[24, 24], [33, 19], [40, 26], [31, 28]].map(a => p(`M${a[0]} ${a[1]}l3 1`, 'none', 'stroke-opacity=".4"')).join('') + p('M6 32h52q0 22-18 25H24Q6 54 6 32z', '#4d8fcf'),
  米: p('M16 16q16 5 32 0 8 20 4 36-20 8-40 0-4-16 4-36z', '#f4ead2') + p('M18 16q-2-8 3-9l5 4 6-4 6 4 5-4q5 1 3 9-14 4-28 0z', '#e0cfa8') + c(32, 38, 10, '#d8342f') + `<text x="32" y="43" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">米</text>`,
  牙刷: `<g transform="rotate(38 32 32)">${r(28, 2, 9, 60, 4.5, '#4d8fcf')}${p('M28 6h-9v19h9z', '#fff')}${p('M20 12h8M20 18h8')}</g>`,
  毛巾: r(12, 8, 40, 48, 4, '#74b9b0') + p('M12 42h40M12 48h40', 'none', 'style="stroke:#fff"') + p('M12 8h40v10H12z', '#9ad3cb') + p('M16 56v5M24 56v5M32 56v5M40 56v5M48 56v5'),
  鞋子: p('M6 24q8 6 16-2l14 12q6 5 18 6 6 2 5 10H6z', '#d8342f') + p('M5 48h55v7q0 2-3 2H8q-3 0-3-2z', '#fff') + p('M24 25l-5 5M30 30l-5 5M36 34l-5 5', 'none', 'style="stroke:#fff"'),
  手表: p('M24 4h16l2 16H22zM22 44h20l-2 16H24z', '#8a5a34') + c(32, 32, 16, '#e9c25d') + c(32, 32, 11, '#fff') + p('M32 25v7l5 4')
};
window.veMon = zh => `<svg class="ic" viewBox="0 0 64 64" aria-hidden="true">${ICON[zh] || c(32, 32, 20, '#ccc')}</svg>`;

const HAIR = {
  long: h => [p('M27 34q-3 30 4 40h38q7-10 4-40z', h), p('M27 40q-2-27 23-28 25 1 23 28-6-3-9-13-14 10-37 13z', h)],
  bun: h => [c(50, 9, 9, h), p('M27 39q-1-26 23-27 24 1 23 27-5-2-7-12-18 3-32 0-2 10-7 12z', h)],
  bob: h => [p('M26 34q-3 20 3 26h42q6-6 3-26z', h), p('M27 38q-1-25 23-26 24 1 23 26l-5-8q-18-6-36 0z', h)],
  tails: h => [p('M27 32q-17 2-13 30 9-4 14-14zM73 32q17 2 13 30-9-4-14-14z', h), p('M27 38q-1-25 23-26 24 1 23 26-8-4-23-14-15 10-23 14z', h)],
  short: h => ['', p('M27 37q-3-26 23-26 26 0 23 26l-5-11q-13 3-20-3-6 6-16 4z', h)],
  spiky: h => ['', p('M27 37q-6-18 6-22l2-6 8 4 6-6 6 6 9-3 1 7q11 5 8 20l-6-11q-17 4-34 0z', h)],
  bald: h => ['', p('M27 42q-3-7 0-12 4 2 3 10zM73 42q3-7 0-12-4 2-3 10z', h)]
};
// o: skin, hair, hs (kiểu tóc), top, bot, skirt, apron, glass, hat, beard, bag. Mỗi phần là một nhóm để cử động được.
const TO = 'translate(50 68) scale(1.36) translate(-50 -68)';
window.veNguoi = (o, mood = 'ok') => {
  const s = o.skin || '#f6cfae', [back, front] = HAIR[o.hs || 'short'](o.hair || '#33252b'), bot = o.bot || '#3a4664';
  const leg = (x, k) => `<g class="lg${k}">${o.skirt ? r(x + 2, 122, 8, 26, 3, s) : r(x, 110, 13, 38, 3, bot)}${p(k === 1 ? 'M33 152q0-7 8-7h8v7z' : 'M67 152q0-7-8-7h-8v7z', o.shoe || '#4a3540')}</g>`;
  const g = o.glass ? `<g fill="#fff5" ${st}><circle cx="41" cy="42" r="7"/><circle cx="59" cy="42" r="7"/><path d="M48 42h4"/></g>` : '';
  const eye = mood === 'happy' ? p('M37 43q4-6 8 0M55 43q4-6 8 0') : `<g class="ey">${e(41, 43, 3.3, 4.6, K, 0)}${e(59, 43, 3.3, 4.6, K, 0)}${c(42.2, 41, 1.3, '#fff', 0)}${c(60.2, 41, 1.3, '#fff', 0)}</g>` + (mood === 'sad' ? p('M36 36l8 2M64 36l-8 2') : '');
  const mouth = `<g class="mo">${mood === 'happy' ? p('M41 51q9 13 18 0z', '#a8323a') : mood === 'sad' ? p('M44 57q6-5 12 0') : p('M44 53q6 5 12 0')}</g>`;
  return `<svg class="ng m-${mood}" viewBox="0 -14 100 172" aria-hidden="true">${e(50, 153, 27, 5, '#0002', 0)}${leg(36, 1)}${leg(51, 2)}<g class="bd"><g transform="${TO}"><g class="hd">${back}</g></g>
  ${o.skirt ? p('M34 104h32l7 26H27z', o.skirt) : ''}
  <g class="al">${p('M31 78q-12 6-13 32l9 2q2-14 8-20z', o.top)}${c(22.5, 113, 5, s)}</g>${p('M44 62h12v12H44z', s)}
  ${p('M31 80q2-9 13-10 6 6 12 0 11 1 13 10l-1 36H32z', o.top)}
  ${o.apron ? p('M38 86h24v31H38zM40 86l3-15M60 86l-3-15', '#b3202a') + `<text x="50" y="107" font-size="13" font-weight="700" fill="#ffe3a3" text-anchor="middle">店</text>` : ''}
  ${o.bag ? p('M36 72l27 40', 'none') + r(58, 106, 18, 15, 4, o.bag) : ''}<g class="ar">${p('M69 78q12 6 13 32l-9 2q-2-14-8-20z', o.top)}${c(77.5, 113, 5, s)}</g>
  <g transform="${TO}"><g class="hd">${c(26, 42, 5, s)}${c(74, 42, 5, s)}${p('M27 38q0-25 23-25t23 25q0 28-23 28T27 38z', s)}${e(34.5, 51, 5, 3.2, '#f2756a77', 0)}${e(65.5, 51, 5, 3.2, '#f2756a77', 0)}${eye}${mouth}
  ${o.beard ? p('M40 51q5-4 10 0 5-4 10 0-4 5-10 2-6 3-10-2z', '#6b5a58') : ''}${front}${g}
  ${o.hat ? p('M26 27q2-21 24-21t24 21q-24-7-48 0z', o.hat) + p('M24 28q26-9 52 0l-2 5q-24-7-48 0z', o.hat) : ''}</g></g></g></svg>`;
};
/* ---- phố ---- */
const mon = (zh, x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 64 64">${ICON[zh] || ''}</svg>`, chu = (t, x, y, z, f, w = '') => `<text x="${x}" y="${y}" font-size="${z}" font-weight="700" fill="${f}" text-anchor="middle" ${w}>${t}</text>`;
const den = (x, y) => `<g class="lt0"><circle cx="${x}" cy="${y + 27}" r="30" fill="url(#quang)"/>${p(`M${x} ${y}v9`)}${r(x - 7, y + 9, 14, 5, 2, '#ffc24a')}${e(x, y + 27, 16, 14, '#f04a32')}<ellipse cx="${x}" cy="${y + 27}" rx="7" ry="11" fill="#ffb347" opacity=".55"/>${p(`M${x} ${y + 13}q-8 14 0 28M${x} ${y + 13}q8 14 0 28`, 'none', 'style="stroke:#a81e25;stroke-width:1.2"')}${r(x - 7, y + 40, 14, 5, 2, '#ffc24a')}${p(`M${x} ${y + 45}v11M${x - 3} ${y + 45}v8M${x + 3} ${y + 45}v8`, 'none', 'style="stroke:#e9a52c;stroke-width:1.6"')}</g>`;
DEF.insertAdjacentHTML('beforeend', `<radialGradient id="quang"><stop stop-color="#ffd98a" stop-opacity=".85"/><stop offset="1" stop-color="#ffc24a" stop-opacity="0"/></radialGradient><linearGradient id="trongnha" x2="0" y2="1"><stop stop-color="#fff2c4"/><stop offset="1" stop-color="#ffb95e"/></linearGradient><linearGradient id="bong" x2="0" y2="1"><stop stop-color="#4a1733" stop-opacity=".42"/><stop offset="1" stop-color="#4a1733" stop-opacity="0"/></linearGradient>`);
const chauhoa = (x, f) => `${[[-9, -8], [0, -15], [9, -8]].map(a => c(x + a[0], 296 + a[1], 8, '#4f9a57')).join('')}${[[-11, -11], [-2, -19], [8, -13], [2, -6]].map(a => c(x + a[0], 296 + a[1], 3.4, f)).join('')}${p(`M${x - 15} 298h30l-4 25h-22z`, '#c9694a')}${r(x - 17, 294, 34, 7, 3, '#dc8160')}`;
// o: zh, name, wall, roof, goods, lock, side (chữ ở cửa)
window.veTiem = o => { const R = o.roof, R2 = pha(R, '#4a1733', .3), g = o.goods || [];
  const cua = (x, k) => `${r(x - 5, 185, 88, 84, 6, '#8a4a2c')}<rect x="${x}" y="190" width="78" height="74" rx="3" fill="${o.lock ? '#9a8c9c' : 'url(#trongnha)'}"/>${o.lock ? '' : g.slice(k * 4, k * 4 + 4).map((z, i) => mon(z, x + 5 + (i % 2) * 36, 194 + (i > 1 ? 37 : 0), 31)).join('')}<path d="M${x} 227h78" stroke="#a8623a" stroke-width="4"/><path d="M${x} 212l22-22h16l-38 38z" fill="#fff" opacity=".3"/>${r(x - 9, 266, 96, 8, 3, '#b9693f')}`;
  return `<svg class="nha" viewBox="0 0 400 340" aria-hidden="true"><ellipse cx="200" cy="328" rx="190" ry="11" fill="#4a1733" opacity=".22"/>${r(46, 112, 308, 212, 3, o.wall)}
  <path d="M47 284h306v39H47z" fill="${pha(o.wall, '#8a4a3a', .45)}"/>${[0, 1, 2].map(n => `<path d="M47 ${284 + n * 13}h306" stroke="#fff" stroke-opacity=".28" stroke-width="1.500"/>${[...Array(9)].map((_, q) => `<path d="M${62 + q * 36 + (n % 2) * 16} ${284 + n * 13}v13" stroke="#fff" stroke-opacity=".28" stroke-width="1.500"/>`).join('')}`).join('')}
  ${cua(68, 0)}${cua(254, 1)}
  ${r(158, 182, 84, 142, 5, '#7a3524')}<rect x="165" y="189" width="70" height="133" rx="2" fill="${o.lock ? '#5a4350' : 'url(#trongnha)'}"/>${[165, 201].map(x => `<path d="M${x + 1} 190h33v131h-33zM${x + 1} 262h33M${x + 12} 190v72M${x + 23} 190v72M${x + 1} 208h33M${x + 1} 244h33" fill="none" stroke="#a24a30" stroke-width="3"/><path d="M${x + 4} 266h27v52h-27z" fill="#a24a30"/>`).join('')}${o.lock ? r(182, 222, 36, 30, 7, '#ffc24a') + p('M190 222v-8q0-10 10-10t10 10v8', 'none', 'style="stroke:#ffd977;stroke-width:5"') + c(200, 235, 4, '#7a3524', 0) : r(170, 214, 60, 25, 6, '#e0402f') + chu('营业中', 200, 232, 16, '#fff')}${c(195, 284, 3, '#ffc24a')}${c(205, 284, 3, '#ffc24a')}
  ${[34, 346].map(x => r(x, 108, 20, 212, 4, '#cf3329') + `<path d="M${x + 5} 116v196" stroke="#ff9a7a" stroke-width="3" opacity=".6"/>` + r(x - 3, 306, 26, 18, 3, '#e8b04a') + r(x - 2, 122, 24, 7, 2, '#e8b04a')).join('')}
  <path d="M47 118h306v30H47z" fill="url(#bong)"/>${r(126, 318, 148, 9, 3, '#e6d3bd')}${r(114, 326, 172, 9, 3, '#d3bba4')}
  ${p('M-2 108Q34 104 60 48h280q26 56 62 60-4 14-26 12H24Q2 122-2 108z', R)}
  <g fill="none" stroke="${R2}" stroke-width="1.6" stroke-linecap="round">${[0, 1, 2, 3, 4].map(n => { const y = 60 + n * 12, w = 143 + n * n * 3 + n * 5, m = 13 + n; return `<path d="${[...Array(m)].map((_, q) => `M${(200 - w + q * 2 * w / m).toFixed(1)} ${y}q${(w / m).toFixed(1)} 11 ${(2 * w / m).toFixed(1)} 0`).join('')}" opacity=".6"/>` }).join('')}</g>
  <path d="M66 52h268l4 9H61z" fill="#fff" opacity=".22"/>${p('M-3 107q14 9 30 8h346q16 1 30-8 1 13-22 15H19q-22-2-22-15z', '#e8b04a')}${r(54, 38, 292, 14, 7, R2)}${p('M56 42q-20 2-20-20 8 9 24 9zM344 42q20 2 20-20-8 9-24 9z', '#e8b04a')}${c(200, 33, 9, '#ffc24a')}${p('M191 38q9 8 18 0', 'none', 'style="stroke:#c98a1e"')}
  ${o.name ? r(106, 62, 188, 34, 17, '#fffaf0') + chu(o.name, 200, 85, o.name.length > 14 ? 15 : 18, '#5a2436', 'style="font-family:var(--dep)"') : ''}
  ${r(104, 126, 192, 50, 9, '#e8b04a')}${r(110, 131, 180, 40, 6, '#a5202b')}${chu(o.zh, 200, 162, 30, '#ffe19a', 'style="font-family:var(--zh);letter-spacing:4px"')}${den(80, 118)}${den(320, 118)}
  ${o.lock ? '' : chauhoa(142, '#ffd34d') + chauhoa(258, '#ff8fa8')}${g[0] && !o.lock ? `<g class="lt0"><path d="M354 150h40" stroke="#7a3524" stroke-width="5" stroke-linecap="round"/>${p('M362 153h30v52l-15 11-15-11z', R)}<circle cx="377" cy="180" r="13" fill="#fffaf0"/>${mon(g[0], 366, 169, 22)}</g>` : ''}</svg>` };
window.veCho = () => `<svg class="nha" viewBox="0 0 400 340" aria-hidden="true"><ellipse cx="200" cy="330" rx="190" ry="10" fill="#4a1733" opacity=".22"/>${r(56, 116, 288, 150, 0, '#7a4a3a')}<rect x="56" y="116" width="288" height="150" fill="url(#trongnha)" opacity=".5"/>${r(38, 106, 16, 220, 4, '#b0623a')}${r(346, 106, 16, 220, 4, '#b0623a')}
  <g class="bs"></g><path d="M52 118h296v44H52z" fill="url(#bong)"/>${den(92, 124)}${den(308, 124)}${p('M34 74h332l22 44H12z', '#1f9a8c')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = 34 + i * 41.5, b = 12 + i * 47, f = i % 2 ? '#fff4dc' : '#1f9a8c'; return p(`M${a} 74h41.500L${b + 47} 118v14q-23.500 20-47 0v-14z`, f) }).join('')}<path d="M34 74h332l5 10H29z" fill="#fff" opacity=".28"/>
  ${r(98, 18, 204, 58, 12, '#e8b04a')}${r(105, 25, 190, 44, 8, '#a5202b')}${chu('批发市场', 200, 60, 35, '#ffe19a', 'style="font-family:var(--zh);letter-spacing:4px"')}</svg>`;
// nền xa: nhà tầng, tháp, mái ngói mờ dần về phía trời
window.veXa = () => { const n = 'fill="#c98fa0"', m = 'fill="#a9688a"'; const thap = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})" ${f}><path d="M-3-128h6v18h-6z"/>${[0, 1, 2, 3].map(i => `<path d="M${-20 - i * 7} ${-84 + i * 28}q14-3 ${15 + i * 3}-20h${10 + i * 8}q3 17 ${15 + i * 3} 20zM${-11 - i * 5} ${-84 + i * 28}h${22 + i * 10}v12h${-22 - i * 10}z"/>`).join('')}<path d="M-26 0h52v40h-52z"/></g>`;
  return `<svg class="xa" viewBox="0 0 800 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g ${n} opacity=".55"><path d="M0 200V120h38V84h34v50h26V60h40v80h30V98h44v44h40V70h12V40h8v30h14v80h46V104h38v46h52V88h34v62h40V52h44v90h34v-40h40v50h36V78h42v60h40v-32h38v94z"/></g>${thap(150, 160, .95, n)}<g ${m} opacity=".6"><path d="M0 200v-32q26-4 36-26h70q10 22 36 26h30q22-4 30-20h84q8 16 30 20h54q26-4 34-28h76q8 24 34 28h40q20-4 28-18h70q8 14 28 18h34q26-4 34-24h52v56z"/></g>${thap(640, 168, 1.05, m + ' opacity=".7"')}<g fill="#7fae7c"><path d="M0 200v-14q30-26 60-6 26-24 56 0 40-20 70 4 40-28 80 0 34-18 64 2 40-28 76-2 36-22 70 2 36-24 74-2 38-20 72 2 34-24 74 0 40-22 104 0v14z"/></g></svg>` };
window.veQuay = (goods = []) => `<svg class="quay" viewBox="0 0 400 130" aria-hidden="true">${[[34, 0], [112, 1], [252, 2], [310, 3]].map(([x, k]) => (goods[k] ? mon(goods[k], x, 0, 38) + mon(goods[k], x + 24, 4, 36) : '') + r(x - 2, 30, 66, 26, 3, '#b9784a') + p(`M${x - 2} 43h66`)).join('')}${r(16, 54, 368, 13, 4, '#74421f')}${r(26, 66, 348, 62, 3, '#c98a52')}${p('M110 66v62M200 66v62M290 66v62', 'none', 'stroke-opacity=".3"')}</svg>`;
window.veCay = () => `<svg class="cay" viewBox="0 0 100 150" aria-hidden="true">${e(50, 146, 34, 5, '#4a173333', 0)}${p('M44 146q3-30 0-62h12q-3 32 1 62z', '#9a5a42')}${c(28, 62, 23, '#e87f9b')}${c(73, 62, 22, '#e87f9b')}${c(50, 40, 30, '#f59ab0')}${c(50, 68, 20, '#f08aa4')}<g fill="#ffd3dc">${[[38, 28], [54, 22], [64, 40], [44, 48], [22, 56], [32, 68], [70, 56], [80, 66], [54, 66]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="4.500"/>`).join('')}</g></svg>`;
window.veDen = () => `<svg class="cay" viewBox="0 0 60 190" aria-hidden="true">${e(30, 186, 22, 4, '#4a173333', 0)}<circle cx="30" cy="42" r="30" fill="url(#quang)"/>${r(27, 60, 6, 122, 2, '#5a3a5c')}${r(17, 176, 26, 9, 3, '#5a3a5c')}${p('M8 27l10-13h24l10 13z', '#1f9a8c')}${e(30, 42, 16, 16, '#ffe08a')}${p('M30 26q-9 16 0 32M30 26q9 16 0 32', 'none', 'style="stroke:#e9a52c;stroke-width:1.4"')}</svg>`;
// biểu tượng của hàng nút dưới phố
window.veNut = n => `<svg class="nut" viewBox="0 0 64 64" aria-hidden="true">${{
  quest: r(12, 12, 40, 44, 4, '#fff4dc') + r(7, 6, 50, 11, 5, '#e0402f') + r(7, 51, 50, 9, 4, '#e0402f') + [27, 37].map((y, i) => `<path d="M19 ${y}l4 4 6-8" fill="none" stroke="#17966d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 ${y}h11" stroke="#c9a27a" stroke-width="4" stroke-linecap="round"/>`).join(''),
  price: p('M8 30L32 7q3-2 7-2l14 1q4 0 4 4l1 14q0 4-3 7L32 56q-4 3-7 0L8 38q-3-4 0-8z', '#ffb52e') + c(46, 17, 4.5, '#fff') + chu('元', 28, 40, 21, '#7a2f1c'),
  deco: r(23, 6, 18, 7, 3, '#ffc24a') + e(32, 29, 24, 18, '#f04a32') + `<ellipse cx="32" cy="29" rx="10" ry="14" fill="#ffb347" opacity=".6"/>` + r(23, 44, 18, 6, 3, '#ffc24a') + p('M27 50v10M32 50v12M37 50v10', 'none', 'style="stroke:#e9a52c;stroke-width:3"'),
  fit: p('M22 9l-16 9 6 15 8-3v25h24V30l8 3 6-15-16-9q-10 9-20 0z', '#3f8fe0') + p('M32 14v41M32 24h7M32 34h7M32 44h7', 'none', 'style="stroke:#ffe19a;stroke-width:2.500"'),
  nv: c(20, 21, 9, '#f6cfae') + p('M10 19q0-11 10-11t10 11q-10-5-20 0z', '#5b3a2a') + p('M4 56q0-22 16-22t16 22z', '#ff9db0') + c(44, 23, 9, '#f6cfae') + p('M34 21q0-11 10-11t10 11q-10-5-20 0z', '#33252b') + p('M28 58q0-22 16-22t16 22z', '#3f8fe0') + r(37, 46, 14, 12, 2, '#e0402f'),
  book: r(10, 7, 44, 50, 6, '#17966d') + r(17, 7, 37, 44, 3, '#fff4dc') + chu('字', 35, 38, 25, '#c22f2b'),
  city: r(12, 20, 8, 38, 2, '#e0402f') + r(44, 20, 8, 38, 2, '#e0402f') + p('M3 19q9-2 13-11h32q4 9 13 11-2 6-8 5H11q-6 1-8-5z', '#1f9a8c') + r(9, 28, 46, 9, 2, '#ffc24a'),
  story: p('M8 12h48q4 0 4 4v26q0 4-4 4H34L21 58V46H8q-4 0-4-4V16q0-4 4-4z', '#8a6ad0') + chu('说', 32, 38, 23, '#fff')
}[n] || ''}</svg>`;
window.veTui = zh => `<svg class="tui" viewBox="0 0 60 70" aria-hidden="true">${ICON[zh] ? mon(zh, 10, 0, 40) : ''}${p('M8 26h44l-5 40H13z', '#e6b877')}${p('M8 26l6 6 6-6 6 6 6-6 6 6 6-6 6 6 2-6', '#f1cd96')}</svg>`;
window.veCun = () => `<svg class="cun" viewBox="0 0 100 80" aria-hidden="true">${e(50, 75, 34, 4, '#0002', 0)}<g class="du">${p('M17 42q-14-5-9-19 9 1 14 13', '#fff')}</g>
  <g class="lg1">${r(27, 55, 9, 19, 4, '#fff')}</g><g class="lg2">${r(37, 55, 9, 19, 4, '#e8dccb')}</g><g class="lg1">${r(57, 55, 9, 19, 4, '#e8dccb')}</g><g class="lg2">${r(66, 55, 9, 19, 4, '#fff')}</g>
  ${p('M16 48q0-13 16-13h34q12 2 11 16 0 13-14 13H30q-14 0-14-16z', '#fff')}${p('M30 35q12-3 20 1-1 14-12 14-10-2-8-15z', '#6b4a3a')}${p('M62 52q8 5 15-2l-1 6q-7 5-14 1z', '#b3202a')}${c(69, 59, 3.6, '#ffc24a')}
  <g class="hd">${p('M55 28q0-19 19-19t19 18q3 3 3 9 0 12-14 13H70q-15-2-15-21z', '#fff')}${p('M73 9q-18 0-18 19 2 8 8 8 13-2 10-27z', '#6b4a3a')}${p('M59 13q-12 0-11 18 8 3 12-5zM88 13q11 2 9 18-7 2-10-6z', '#4f352a')}
  <g class="ey">${e(70, 28, 2.6, 3.4, K, 0)}${e(86, 28, 2.6, 3.4, K, 0)}</g>${e(80, 35, 4, 3, K, 0)}${p('M73 41q4 4 7-1 3 5 7 1')}<g class="mo">${p('M77 43q3 9 6 0z', '#ef7a85')}</g></g></svg>`;
window.veKhi = () => `<svg class="khi" viewBox="0 0 90 90" aria-hidden="true">${e(46, 86, 24, 4, '#0002', 0)}${p('M22 62Q4 62 7 44q3-9 10-4', 'none', 'style="stroke-width:6"')}<g class="lg1">${r(32, 66, 10, 20, 5, '#8a5a3a')}</g><g class="lg2">${r(50, 66, 10, 20, 5, '#8a5a3a')}</g>${e(46, 60, 18, 17, '#8a5a3a')}${e(48, 62, 10, 11, '#ecc79c')}
  <g class="ar">${p('M58 52q16-2 20-16l6 4q-5 20-24 22z', '#8a5a3a')}</g>${c(24, 26, 8, '#ecc79c')}${c(72, 26, 8, '#ecc79c')}${c(48, 26, 22, '#8a5a3a')}${p('M32 26q0-11 8-11t8 5q0-5 8-5t8 11q2 19-16 20-18-1-16-20z', '#ecc79c')}${e(41, 25, 2.5, 3.5, K, 0)}${e(55, 25, 2.5, 3.5, K, 0)}${p('M39 35q9 8 18 0z', '#a8323a')}</svg>`;
window.veLiXi = () => `<svg viewBox="0 0 60 76" aria-hidden="true">${r(5, 4, 50, 68, 7, '#d8342f')}${p('M5 12q25 26 50 0', '#b3202a')}${c(30, 28, 10, '#ffc24a')}<text x="30" y="33" font-size="13" font-weight="700" text-anchor="middle" fill="#7c1219">福</text></svg>`;
// đồ trang trí: [chữ, pinyin, nghĩa, giá, lớp css, hình]
const bulb = (x, y, f) => p(`M${x} ${y}v5`) + e(x, y + 10, 4, 5.5, f);
window.TRANGTRI = [
  ['彩灯', 'cǎidēng', 'đèn dây', 60, 'cd', `<svg viewBox="0 0 300 40" preserveAspectRatio="none">${p('M2 4q37 18 74 6t74 4 74-4 74-6', 'none')}${[20, 55, 90, 125, 160, 195, 230, 265].map((x, i) => `<g class="b${i % 4}">${bulb(x, 10 + (i % 3) * 1.5, ['#ef5a55', '#f7d047', '#4d8fcf', '#5fa052'][i % 4])}</g>`).join('')}</svg>`],
  ['灯笼', 'dēnglong', 'đèn lồng', 80, 'dl', `<svg viewBox="0 0 50 90">${p('M25 0v16')}${r(16, 16, 18, 6, 2, '#ffc24a')}${e(25, 40, 21, 20, '#d8342f')}${p('M25 20q-13 20 0 40M25 20q13 20 0 40')}${r(16, 58, 18, 6, 2, '#ffc24a')}${p('M25 64v20M20 64v14M30 64v14', 'none', 'style="stroke:#c98a1e"')}</svg>`],
  ['花瓶', 'huāpíng', 'bình hoa', 100, 'hp', `<svg viewBox="0 0 60 100">${p('M30 60V28M30 60L15 30M30 60l16-28')}${[[30, 20, '#ef5a55'], [14, 27, '#f7d047'], [47, 28, '#f4a3b5']].map(a => c(a[0], a[1], 9, a[2]) + c(a[0], a[1], 3, '#fff8ec')).join('')}${p('M20 54h20l-2 8q11 8 9 20-1 14-10 14H23q-9 0-10-14-2-12 9-20z', '#4d8fcf')}${p('M15 78q15 7 30 0')}</svg>`],
  ['地毯', 'dìtǎn', 'tấm thảm', 150, 'dt', `<svg viewBox="0 0 300 60" preserveAspectRatio="none">${e(150, 30, 146, 27, '#b3202a')}<ellipse cx="150" cy="30" rx="128" ry="20" fill="none" stroke="#ffc24a" stroke-width="5"/><ellipse cx="150" cy="30" rx="70" ry="10" fill="#e07a5a" stroke="#ffc24a" stroke-width="3"/></svg>`],
  ['鱼缸', 'yúgāng', 'bể cá', 250, 'yg', `<svg viewBox="0 0 100 80">${r(4, 10, 92, 62, 8, '#bfe6f2')}<path d="M7 26h86v38q0 5-5 5H12q-5 0-5-5z" fill="#6fbfe0"/><path d="M7 60q20-6 43 0t43 0v4q0 5-5 5H12q-5 0-5-5z" fill="#ecc79c"/>${p('M80 66q-6-12 0-20 5-8 0-14', 'none', 'style="stroke:#3f8f4a;stroke-width:4"')}<g class="ca">${p('M30 44q10-11 20 0-10 11-20 0zM31 44l-9-7v14z', '#f08a2c')}${c(43, 42, 1.6, K, 0)}</g><g class="ca2">${p('M56 56q7-7 14 0-7 7-14 0zM57 56l-7-5v10z', '#f7d047')}${c(65, 55, 1.3, K, 0)}</g></svg>`]
];
}
