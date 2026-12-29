// Tranh của Khám phá Trung Quốc, Thượng Hải: Bến Thượng Hải và ngõ cổ.
(() => {
  const K = veKham, { mai, den, cay, bui, may, san, P, R, C, El, T, U, vien, net, N, lap, rd, gieo, VI } = K;
  const o6 = (x, y, w, h, c, d, m = '#ffe08a') => lap(c, i => lap(d, j => R(x + i * w / c + w / c * .2, y + j * h / d + h / d * .2, w / c * .6, h / d * .55, m)));
  // bốn tòa nhà nổi tiếng; lớp .sg là đèn
  const TOA = {
    ngoc: [120, 236, P('M40 236L56 60h8l16 176z', '#7a6f9a', vien(2)) + C(60, 168, 31, '#c86a94', vien(2.4)) + C(60, 84, 20, '#c86a94', vien(2.2)) + C(60, 44, 8, '#c86a94', vien(1.6)) + P('M60 36V0M30 236l20-60M90 236l-20-60', 'none', net('#7a6f9a', 5)), C(60, 168, 31, '#ff5fa2') + C(60, 84, 20, '#ff7fb8') + C(60, 44, 8, '#ffb0d6') + lap(5, i => P(`M${32 + i * 2} ${152 + i * 8}h${56 - i * 4}`, 'none', net('#fff', 2, .8))) + P('M60 60v90M60 200v34', 'none', net('#ffe08a', 4))],
    cao: [84, 296, P('M12 296Q6 150 22 30 30 2 60 0 74 6 70 34 82 160 74 296z', '#6f84a8', vien(2.4)) + P('M22 30Q60 120 20 296M60 0Q84 130 52 296', 'none', net('#56698c', 3)), P('M22 30Q60 120 20 296M60 0Q84 130 52 296', 'none', net('#8ff0ff', 5)) + lap(14, i => P(`M${18 - i * .4} ${40 + i * 18}h${52 + i * .4}`, 'none', net('#fff3b0', 3, .85)))],
    mo: [72, 260, P('M8 260V60L22 4h30l14 56v200z', '#7f8fa8', vien(2.4)) + P('M24 18h24l5 26H19z', '#2b2450', vien(2)), lap(12, i => P(`M14 ${70 + i * 15}h46`, 'none', net('#9fe3ff', 4))) + P('M8 60L22 4h30l14 56', 'none', net('#fff', 4))],
    thap: [76, 226, lap(6, i => P(`M${8 + i * 4} ${226 - i * 32}v-30h${60 - i * 8}v30z`, '#8a8f9f', vien(2)) + P(`M${4 + i * 4} ${196 - i * 32}h${68 - i * 8}`, 'none', net('#666b80', 4))) + P('M38 34V0', 'none', net('#8a8f9f', 5)), lap(6, i => o6(12 + i * 4, 198 - i * 32, 52 - i * 8, 26, 5, 2)) + P('M38 34V0', 'none', net('#ffe08a', 5))]
  }, veToa = k => `<svg viewBox="0 0 ${TOA[k][0]} ${TOA[k][1]}" aria-hidden="true">${TOA[k][2]}<g class="sg">${TOA[k][3]}</g></svg>`;
  const XX = [700, 814, 906, 1000];
  // mặt nhà trong ngõ: 3 tầng, 4 cửa sổ
  const VX = i => 1000 + i * 118, VY = l => 292 - l * 92;
  const CS = {
    meo: P('M34 74q-4-26 10-28l-2-14 9 7h12l9-7-2 14q12 6 8 28z', '#f0a04a', vien(2)) + C(51, 48, 1.8, VI) + C(62, 48, 1.8, VI), hoa: lap(3, i => P(`M${28 + i * 22} 74v-18`, 'none', net('#4f8a3a', 3)) + C(28 + i * 22, 50, 8, ['#ff7f9d', '#ffd34d', '#ff7f9d'][i], vien(1.4)) + C(28 + i * 22, 50, 3, '#fff3c4')) + R(18, 66, 66, 11, '#b5683a', 3, vien(1.6)), ao: P('M4 24h92', 'none', net('#6b5a50', 2.6)) + P('M18 26l-9 9 6 7 5-3v26h26V39l5 3 6-7-9-9z', '#4f8fd0', vien(1.8)) + P('M62 26h24v34h-9l-3-20-3 20h-9z', '#d8506a', vien(1.8)), den: R(12, 14, 76, 60, '#ffe08a') + C(50, 30, 8, '#fff8d8') + P('M50 14v8', 'none', net('#8a5a2e', 3)), chim: P('M50 14v8', 'none', net('#8a5a2e', 3)) + P('M30 70V44q0-22 20-22t20 22v26z', 'none', net('#c98a2e', 3.4)) + P('M40 24v46M50 22v48M60 24v46', 'none', net('#c98a2e', 2)) + El(50, 54, 8, 7, '#ffd34d', vien(1.4)), trong: ''
  };
  const cuaSo = k => `<svg viewBox="0 0 100 84" aria-hidden="true">${R(8, 10, 84, 66, k === 'den' ? '#ffe08a' : '#8fb0c0', 2, vien(2.6))}${k === 'trong' ? P('M50 10v66M8 40h84', 'none', net('#6b3a2a', 4)) : ''}${CS[k]}${R(3, 74, 94, 8, '#c9b8a0', 2, vien(1.8))}</svg>`;
  Object.assign(K.CANH, {
    wt() {
      gieo(111); const w = 2000;
      return { w, sky: ['#1b1b4a', '#4a3a78', '#c86a86'], far: lap(60, i => C(rd(1300), rd(260) - 160, 1 + rd(2), '#fff', `opacity="${.4 + rd(5) / 10}"`)) + lap(26, i => R(i * 80 - 40, 246 - (i * 53) % 90, 66, 160, ['#3a3468', '#443c78', '#352f60'][i % 3]) + o6(i * 80 - 36, 252 - (i * 53) % 90, 58, 60, 5, 5, '#ffd98a66')), mid: '',
        main: `<linearGradient id="kv-hp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5590"/><stop offset="1" stop-color="#2f2a5c"/></linearGradient>` + R(-80, 250, w + 160, 80, 'url(#kv-hp)') + lap(60, i => P(`M${rd(w)} ${256 + rd(40)}h${14 + rd(30)}`, 'none', net(['#ffb0d0', '#ffe08a', '#9fe3ff'][i % 3], 2.4, .55))) + `<g transform="translate(420 282)">${P('M-70-6h150l-18 22h-118z', '#f3ece0', vien(2))}${R(-46, -26, 92, 20, '#f3ece0', 3, vien(1.8))}${o6(-42, -24, 84, 14, 7, 1)}${P('M-60-6h130', 'none', net('#ffd34d', 3))}</g>`
          + san(w, 312, '#a89aa8', '#7d7088', '#5f5470', 60) + lap(32, i => R(-60 + i * 76, 288, 8, 36, '#4a4058', 2, vien(1.2))) + R(-80, 284, w + 160, 8, '#5b4f6c', 3, vien(1.4)) + [190, 640, 1090, 1540, 1880].map(x => `<g transform="translate(${x} 322)"><circle cx="0" cy="-150" r="46" fill="${U('sang')}"/>${R(-4, -140, 8, 140, '#33293f', 2, vien(1.4))}${C(0, -150, 13, '#fff3c4', vien(1.8))}${C(-20, -132, 9, '#fff3c4', vien(1.5))}${C(20, -132, 9, '#fff3c4', vien(1.5))}</g>`).join('')
          + `<g transform="translate(330 326)">${P('M-24 0L0-62 24 0M0-62V0', 'none', net('#4a3a30', 5))}${R(-30, -98, 60, 40, '#5b3a2a', 4, vien(2.2))}${C(8, -78, 12, '#9fc0d0', vien(2.4))}</g>`,
        front: '' };
    },
    ld() {
      gieo(113); const w = 1960, gc = (x, y, W, H, m) => R(x, y, W, H, m, 0, vien(2)) + lap(H / 16 | 0, j => P(`M${x} ${y + j * 16}h${W}`, 'none', net('#fff', 1.6, .16))), cong = (x, t) => `<g transform="translate(${x} 322)">${R(-46, -118, 92, 118, U('da'), 3, vien(2.4))}${P('M-46-118Q0-160 46-118z', U('da'), vien(2.4))}${R(-32, -96, 64, 96, '#33262a', 2, vien(2))}${P('M0-96V0', 'none', net('#8a6a4a', 2.4))}${C(-8, -48, 4, U('vang'), vien(1.2))}${C(8, -48, 4, U('vang'), vien(1.2))}${T(0, -124, 17, t, '#7a2320')}</g>`;
      return { w, sky: ['#cfe0e8', '#ece6da', '#f8ead0'], far: '', mid: '', main: gc(-80, -260, 980, 584, '#a85a4a') + gc(900, 2, 540, 322, '#b86a54') + gc(1440, -260, 620, 584, '#8f8a88') + mai(1170, -46, 590, 50, 'do') + lap(3, l => R(900, VY(l) + 6, 540, 7, U('da'), 0, vien(1.4)))
          + lap(5, i => lap(3, j => R(24 + i * 180, -110 + j * 120, 70, 84, '#7a93a0', 2, 'stroke="#e8dcc4" stroke-width="8"'))) + [1540, 1720, 1880].map(x => R(x - 34, 60, 68, 84, '#7a93a0', 2, 'stroke="#e8dcc4" stroke-width="8"')).join('') + cong(140, '福') + cong(500, '吉庆里') + cong(1880, '春') + P('M620 90Q760 118 900 84', 'none', net('#5b4a44', 2.6)) + lap(4, i => P(`M${660 + i * 56} ${100 + (i % 2) * 5}h34v${40 - i * 4}h-34z`, ['#4f8fd0', '#ffd34d', '#ff8fa8', '#fff'][i], vien(1.6))) + san(w, 316, '#b8aca0', '#8d8278', '#746a62', 56)
          + `<g transform="translate(720 326)">${C(-34, -22, 22, 'none', net('#33292f', 4))}${C(34, -22, 22, 'none', net('#33292f', 4))}${P('M-34-22L-12-56h34L34-22M-12-56L4-22h-38M4-22l18-34M22-56v-12h12M-16-62h-14', 'none', net('#3f7a8a', 4))}</g>`, front: '' };
    }
  });
  Object.assign(K.DAO, {
    wt: () => K.dao(R(-90, -10, 180, 20, '#5b4f8a', 3, vien(1.4)) + Object.keys(TOA).map((k, i) => `<g transform="translate(${-66 + i * 36} ${-TOA[k][1] * .4 - 6}) scale(.4)">${TOA[k][2]}${TOA[k][3]}</g>`).join('') + R(-90, -8, 180, 8, '#8a7ab0', 3, vien(1.2)), ['#c8bcd8', '#8f82a8']),
    ld: () => K.dao(R(-66, -88, 132, 98, '#b86a54', 2, vien(1.8)) + mai(0, -118, 160, 34, 'do') + [-44, 44].map(x => R(x - 14, -74, 28, 30, '#8fb0c0', 1, 'stroke="#f0e4cc" stroke-width="4"')).join('') + R(-20, -44, 40, 54, U('da'), 2, vien(1.6)) + R(-13, -36, 26, 46, '#33262a', 1, vien(1.4)), ['#d8c8b8', '#9a8474'])
  });
  Object.assign(hinhMon, {
    鱼骨: El(32, 46, 29, 11, '#fff', vien(2.4)) + P('M16 42h28M22 35v14M29 34v16M36 36v12', 'none', net('#8a93a5', 3)) + P('M44 34l12 8-12 8z', '#c9d2dc', vien(1.8)) + P('M8 34l8 8-8 8', 'none', net('#8a93a5', 3)), 湿衣服: P('M20 12L4 24l8 10 6-4v26h28V30l6 4 8-10L44 12q-12 8-24 0z', '#4f8fd0', vien(2.4)) + [[14, 60], [32, 62], [50, 60]].map(([x, y]) => P(`M${x} ${y - 10}q-6 8 0 10 6-2 0-10z`, '#8fd0ff', vien(1.2))).join(''), 坏花: P('M16 40h32l-5 20H21z', '#b5683a', vien(2.4)) + P('M24 40V22M32 40V14M40 40V26', 'none', net('#4f8a3a', 4)) + P('M20 24l8-4M28 16l8-4M36 28l8-4', 'none', net('#4f8a3a', 3)) + P('M50 36q6-2 4-8-8 0-4 8z', '#ff7f9d', vien(1.4)), 空盒: P('M6 26l26-10 26 10-26 10z', '#e8c98a', vien(2.4)) + P('M6 26v22l26 10V36zM58 26v22L32 58V36z', '#d8a860', vien(2.4)) + C(16, 54, 3, '#a86a3a') + C(48, 58, 2.6, '#a86a3a'), 高帽子: P('M18 44V16q14-8 28 0v28z', '#4a3a78', vien(2.4)) + El(32, 45, 28, 7, '#4a3a78', vien(2.4)) + P('M18 38q14 6 28 0', 'none', net('#ffd34d', 4)) + P('M2 16h10M0 26h12M4 6h8', 'none', net('#9ab8d0', 3))
  });
  K.VE = Object.assign(K.VE || {}, { TOA });
})();
