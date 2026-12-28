// Nhạc nền: danh sách bài không lời tự soạn, phát bằng Web Audio, và nhạc người chơi tự chọn trong máy (chỉ lưu trên máy này).
// Giai điệu: mỗi ký tự một nốt móc đơn. 0-4 là đô rê mi son la, 5-9 cao hơn một quãng tám, a b c cao nữa, x y z là mi son la thấp, - ngân, . nghỉ.
window.makeNhac = sv => {
  const BAI = [
    { zh: '老街', py: 'Lǎojiē', vi: 'Phố cổ', loai: 'Bài quen thuộc của game', goc: 1 },
    { zh: '晚风', py: 'Wǎnfēng', vi: 'Gió chiều', loai: 'Nhạc trẻ, chậm', bpm: 74, key: 60, day: ['piano', 'nhi'], dem: 'piano', nen: 1, trong: 'k...s..k|k..ks...',
      hA: 'Am F C G Am F G C', mA: ['..2345-4', '5-42--..', '..2323-0', '1---..01', '2-45--64', '5---4-2-', '1-23--21', '0-----..'],
      hB: 'F G Em Am F G C C', mB: ['7-767-54', '6-5-3---', '..3578-7', '5-4-2---', '4-5-7-65', '6-7-8---', '7-6-5---', '------..'] },
    { zh: '骑车去海边', py: 'Qí chē qù hǎibiān', vi: 'Đạp xe ra biển', loai: 'City pop, vui', bpm: 104, key: 62, day: ['tranh', 'sao'], dem: 'dien', nen: 1, nhun: 1, trong: 'K.hkS.hk|K.hkS.hh',
      hA: 'F G Em Am F G C C', mA: ['5-545-7-', '6-5-3-..', '3-3578-7', '5-----..', '5-545-7-', '8-7-6-5-', '7--5--3-', '2---....'],
      hB: 'Dm G C Am Dm G C C', mB: ['1.1.4-6-', '6-53--..', '2.2.5-7-', '7-54--..', '4.4.6-9-', '8-7-6---', '5-7-5---', '------..'] },
    { zh: '月下竹林', py: 'Yuè xià zhúlín', vi: 'Rừng trúc dưới trăng', loai: 'Cổ phong', bpm: 66, key: 57, day: ['sao', 'tranh'], dem: 'tranh', nen: 1, trong: 'k.......|k...t...',
      hA: 'Am Am F C Dm Am G Am', mA: ['4--57---', '7-654---', '5--4----', '3-2-0---', '1--24---', '5-42----', '1-2-3-1-', 'z-------'],
      hB: 'F G Am Am F G Am Am', mB: ['7--9----', '8-7-6---', '7-54--57', '9-------', '9-878-7-', '6-5-3---', '4-------', '------..'] },
    { zh: '雨天的茶馆', py: 'Yǔtiān de cháguǎn', vi: 'Quán trà ngày mưa', loai: 'Lo-fi, để tập trung', bpm: 78, key: 63, day: ['dien', 'dien'], dem: 'dien', nen: 0, nhun: 1, mua: 1, trong: 'K.hhS.hk|K.khS.hh',
      hA: 'F Em Dm C F Em Dm G', mA: ['..54--2-', '3-2-----', '..1-4--2', '0-------', '..57--4-', '5-3-2---', '4--2-1--', '3-----..'],
      hB: 'Am Em F C Dm Em F G', mB: ['4---2-0-', '2-3-----', '4-5-4-0-', '2-------', '1-2-4---', '5-3-----', '4--5--7-', '6-----..'] },
    { zh: '热闹的夜市', py: 'Rènao de yèshì', vi: 'Chợ đêm náo nhiệt', loai: 'Nhạc nhảy', bpm: 122, key: 57, day: ['kin', 'tranh'], dem: 'cat', nen: 1, trong: 'khKhshKh|khKhshSh',
      hA: 'Am F C G Am F C G', mA: ['4.45.54.', '5.54.2..', '2.23.32.', '3.31....', '4.45.57.', '7.75.4..', '5.53.2..', '1.13....'],
      hB: 'F G Am Am F G Am Am', mB: ['7-7.8.7.', '6-6.7.6.', '5-4.5.7.', '9---....', '9-9.8.7.', '8-8.7.6.', '7-5.4.5.', '4---....'] },
    { zh: '高铁出发', py: 'Gāotiě chūfā', vi: 'Tàu cao tốc lên đường', loai: 'Điện tử, tươi sáng', bpm: 112, key: 60, day: ['kin', 'dien'], dem: 'cat', nen: 1, trong: 'K.h.S.hk|KhhkS.hh',
      hA: 'C G Am F C G F G', mA: ['5-7-8---', '8-6-5-3-', '4-5-7---', '5-4-----', '5-7-8-a-', '8-6-----', '9-8-7-5-', '6-----..'],
      hB: 'F G C Am F G C C', mB: ['9--7--5-', '8--6--3-', '7-8-7-5-', '4-----..', '4-5-7-9-', '8-9-8-6-', '5-------', '------..'] },
    { zh: '想家', py: 'Xiǎng jiā', vi: 'Nhớ nhà', loai: 'Nhạc trẻ, da diết', bpm: 68, key: 58, day: ['nhi', 'piano'], dem: 'piano', nen: 1, trong: 'k...s...|k..ks..k',
      hA: 'C Em F G C Em F G', mA: ['0-2-3-2-', '3---2---', '4-5-4-2-', '1-------', '0-2-3-5-', '3---7-5-', '4-54--20', '1-----..'],
      hB: 'Am Em F C Dm Am G C', mB: ['7---54--', '3-5-7---', '9-7-5-4-', '3-2-----', '4-6-7-6-', '5-4-2---', '3-1-2-1-', '0-------'] },
    { zh: '雪山的早上', py: 'Xuěshān de zǎoshang', vi: 'Sáng trên núi tuyết', loai: 'Nhẹ, thư giãn', bpm: 60, key: 62, day: ['chuong', 'sao'], dem: 'chuong', nen: 1, trong: '',
      hA: 'C F C G Am F C G', mA: ['7---5---', '9---7---', '8-7-5---', '6-------', '7---9---', 'a---9-7-', '8---7-5-', '6-------'],
      hB: 'F C Dm Am F C G C', mB: ['5-7-9---', '7---5---', '6-9-6-4-', '5-------', '4---5-7-', '8---5---', '6-3-1---', '0-------'] }
  ];
  const HOP = { C: [0, 4, 7], Dm: [2, 5, 9], Em: [4, 7, 11], F: [5, 9, 12], G: [7, 11, 14], Am: [9, 12, 16] }, SC = [0, 2, 4, 7, 9], hz = m => 440 * 2 ** ((m - 69) / 12);
  const bac = c => c === 'x' ? -3 : c === 'y' ? -2 : c === 'z' ? -1 : parseInt(c, 16), not = n => SC[((n % 5) + 5) % 5] + 12 * Math.floor(n / 5);
  let ax, out, vang, on, timer = 0, at = 0, k = 0, ds = [], cu = null, tam = 0, tl; const TO = .07;
  const doc = () => { try { return JSON.parse(localStorage.getItem('phn-nhac')) || {} } catch (e) { return {} } }, D = Object.assign({ b: 0, lap: 0, to: 60 }, doc()), ghi = () => { try { localStorage.setItem('phn-nhac', JSON.stringify(D)) } catch (e) {} };
  /* nhạc cụ */
  const am = (w, f, t, d, g, o = {}) => { const s = ax.createOscillator(), a = ax.createGain(); s.type = w; s.frequency.value = f; if (o.tu) { s.frequency.setValueAtTime(o.tu, t); s.frequency.exponentialRampToValueAtTime(f, t + (o.luot || .08)) } a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + (o.vao || .008)); if (o.giu) { a.gain.setValueAtTime(g, t + Math.max(o.vao || .008, d - .08)); a.gain.linearRampToValueAtTime(.0001, t + d + .1) } else a.gain.exponentialRampToValueAtTime(.0001, t + d); let x = s; if (o.loc) { const l = ax.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = o.loc; x.connect(l); x = l } x.connect(a).connect(out); if (o.vang) a.connect(vang); const het = t + d + .12; if (o.rung) { const r = ax.createOscillator(), q = ax.createGain(); r.frequency.value = 5.4; q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(f * o.rung, t + Math.min(.45, d)); r.connect(q).connect(s.frequency); r.start(t); r.stop(het) } s.start(t); s.stop(het) };
  const oa = (t, d, g, f, kieu = 'highpass') => { const s = ax.createBufferSource(), l = ax.createBiquadFilter(), a = ax.createGain(); s.buffer = on; s.loop = true; l.type = kieu; l.frequency.value = f; a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(l).connect(a).connect(out); s.start(t, Math.random() * .3); s.stop(t + d + .02) };
  const CU = {
    piano: (m, t, d, g) => { am('triangle', hz(m), t, Math.max(.9, d * 1.3), g * .6, { vang: 1 }); am('sine', hz(m + 12), t, .5, g * .16) },
    dien: (m, t, d, g) => { am('sine', hz(m), t, Math.max(.8, d * 1.2), g * .62, { vang: 1 }); am('sine', hz(m) * 3.99, t, .12, g * .09) },
    tranh: (m, t, d, g) => { am('sawtooth', hz(m), t, Math.max(.7, d), g * .32, { loc: 2400, tu: hz(m) * 1.012, luot: .05, vang: 1 }); am('triangle', hz(m), t, .9, g * .3) },
    sao: (m, t, d, g) => { am('sine', hz(m + 12), t, d, g * .4, { vao: .05, giu: 1, rung: .007, tu: hz(m + 11), vang: 1 }); am('triangle', hz(m + 12), t, d, g * .1, { vao: .06, giu: 1 }) },
    nhi: (m, t, d, g) => am('sawtooth', hz(m), t, d, g * .4, { vao: .07, giu: 1, rung: .009, tu: hz(m - 1), luot: .11, loc: 1500, vang: 1 }),
    kin: (m, t, d, g) => am('square', hz(m), t, Math.min(d, .6), g * .24, { loc: 2200, vao: .012, vang: 1 }),
    cat: (m, t, d, g) => am('sawtooth', hz(m), t, .16, g * .3, { loc: 1700 }),
    chuong: (m, t, d, g) => { am('sine', hz(m), t, 1.8, g * .5, { vang: 1 }); am('sine', hz(m) * 2.76, t, .5, g * .09) }
  };
  const GO = { k: t => am('sine', 46, t, .22, .75, { tu: 130, luot: .07 }), h: t => oa(t, .045, .09, 7500), s: t => { oa(t, .15, .26, 1500, 'bandpass'); am('triangle', 180, t, .08, .16) }, t: t => oa(t, .07, .22, 2100, 'bandpass') };
  /* một bài: 4 ô dạo, A B, rồi A B lần hai đổi nhạc cụ và có bè đuổi */
  const SO = 36 * 8;
  const buoc = (b, i, t, m) => { const o = Math.floor(i / 8), n = i % 8, dao = o < 4, q = dao ? o : (o - 4) % 16, B = !dao && q > 7, r = q % 8, lan = o >= 20 ? 1 : 0, h = HOP[(B ? b.hB : b.hA).split(' ')[r]], day = b.key;
    if (!dao) { const M = B ? b.mB : b.mA, c = M[r][n]; if (c !== '-' && c !== '.') { let dai = 1, a = r, e = n; for (;;) { if (++e > 7) { e = 0; if (++a > 7) break } if (M[a][e] !== '-') break; dai++ } const cao = day + not(bac(c)); CU[b.day[lan]](cao, t, dai * m * .96, .62); if (lan && B && dai > 2) CU[b.dem](cao + 12, t + m * 2, m, .2) } }
    const ph = [0, 1, 2, 1, 2, 1, 2, 1][n]; if (!(b.nhun && n % 2 === 0 && n) && (b.bpm > 70 || n % 2 === 0)) CU[b.dem](day - 12 + h[ph] + (n === 4 || n === 6 ? 12 : 0), t, m * 2, dao ? .42 : .26);
    if (n === 0 || n === 4 || b.nhun && n === 3) am('triangle', hz(day - 24 + (h[0] > 7 ? h[0] - 12 : h[0]) + (n === 4 && !b.nhun ? 7 : 0)), t, m * (b.nhun ? 1.6 : 3), .5, { loc: 500 });
    if (b.nen && n === 0) h.forEach(x => am('sawtooth', hz(day - 12 + x), t, m * 8, .045, { vao: m * 1.5, giu: 1, loc: 900, vang: 1 }));
    if (b.trong && !(dao && o < 2)) { const p = b.trong.split('|')[o % 2][n], th = p.toLowerCase(); if (GO[th]) GO[th](t); if (p !== th) GO.h(t) }
    if (b.mua && i % 4 === 0) oa(t, m * 5, .035, 3200, 'bandpass') };
  /* bài cũ của game giữ nguyên từng nốt */
  const MEL = [[4, -1, 5, 4, 2, -1, 4, -1, 1, 2, 4, 2, 1, -1, 0, -1], [2, -1, 4, 5, 7, -1, 5, 4, 5, -1, -1, 4, 2, -1, -1, -1], [7, -1, 7, 5, 4, -1, 5, 7, 9, 7, 5, 4, 5, -1, 4, -1], [2, 4, 2, 1, 0, -1, 1, 2, 4, -1, 2, 1, 0, -1, -1, -1]], BAS = [[0, 3], [1, 3], [2, 4], [0, 3]], bh = (n, b = 293.66) => b * 2 ** (not(n) / 12);
  const goc = (i, t) => { const q = Math.floor(i / 16) % 4, j = i % 16, n = MEL[q][j]; if (n >= 0) { am('triangle', bh(n), t, .5, .5); am('sine', bh(n) * 2, t, .22, .12) } if (j % 4 === 0) am('sine', bh(BAS[q][j % 8 ? 1 : 0], 73.42), t, .5, .55); if (j % 4 === 2) am('square', 1150, t, .035, .16) };
  const dat = (c, dich) => { ax = c; out = ax.createGain(); vang = ax.createGain(); vang.gain.value = .3; const d = ax.createDelay(1), f = ax.createGain(), l = ax.createBiquadFilter(); d.delayTime.value = .29; f.gain.value = .34; l.type = 'lowpass'; l.frequency.value = 2200; vang.connect(d); d.connect(l).connect(f).connect(d); l.connect(out); out.connect(dich); const s = ax.sampleRate; on = ax.createBuffer(1, s, s); const x = on.getChannelData(0); for (let i = 0; i < s; i++) x[i] = Math.random() * 2 - 1 };
  const mot = (b, i, t) => { if (b.goc) { goc(i, t); return .19 } const m = 30 / b.bpm; buoc(b, i, t + (b.nhun && i % 2 ? m * .16 : 0), m); return m };
  const mucTo = () => TO * D.to / 60, vol = (g, t = .15) => { if (out) out.gain.setTargetAtTime(g, ax.currentTime, t); if (tl) tl.gain.gain.setTargetAtTime(g / TO * .55, ax.currentTime, t) };
  /* nhạc trong máy: cất trong bộ nhớ của trình duyệt trên máy này, không gửi đi đâu */
  const kho = (che, f) => new Promise((r, x) => { const q = indexedDB.open('phn-nhac', 1); q.onupgradeneeded = () => q.result.createObjectStore('bai', { keyPath: 'id', autoIncrement: true }); q.onerror = () => x(q.error); q.onsuccess = () => { const d = q.result, tx = d.transaction('bai', che); let kq; const y = f(tx.objectStore('bai')); if (y) y.onsuccess = () => kq = y.result; tx.oncomplete = () => { d.close(); r(kq) }; tx.onerror = tx.onabort = () => { d.close(); x(tx.error) } } });
  const nap = async () => { try { ds = (await kho('readonly', s => s.getAll())).map(x => ({ id: x.id, ten: x.ten, tep: new Blob([x.du], { type: x.loai }) })) } catch (e) { ds = [] } return ds };
  const san = nap();
  const N = {
    BAI, D, get ds() { return ds }, san, bao: null,
    ten: () => { const b = N.bai(); return b.ten || b.vi },
    bai: () => { if (typeof D.b === 'string') { const x = ds.find(e => 'm' + e.id === D.b); if (x) return x } return BAI[D.b] || BAI[0] },
    tat() { if (tl && cu) { tl.a.pause(); URL.revokeObjectURL(cu); cu = null; tl.a.removeAttribute('src') } },
    async vao() { const lan = ++tam; N.tat(); k = 0; at = 0; await san; if (lan !== tam || !timer) return; const b = N.bai(); if (b.tep) { if (!tl) { const a = new Audio(); a.playsInline = true; const g = ax.createGain(); ax.createMediaElementSource(a).connect(g).connect(ax.destination); tl = { a, gain: g }; a.onended = () => N.qua(1, 1); a.onerror = () => { if (!cu) return; N.loi = N.ten(); if (++N.hong > ds.length) { N.hong = 0; D.b = 0; ghi(); } else N.qua(1, 2); if (!D.b) N.vao(); N.bao && N.bao(1) }; a.onplaying = () => { N.hong = 0 } } cu = URL.createObjectURL(b.tep); tl.a.src = cu; vol(mucTo()); tl.a.play().catch(() => {}) } N.bao && N.bao() },
    hong: 0,
    qua(d, tu) { if (tu === 1 && D.lap) return N.vao(); const L = [...BAI.map((_, i) => i), ...ds.map(x => 'm' + x.id)], tep = N.bai().tep; let M = L; if (tu && tep) M = L.slice(BAI.length); const i = Math.max(0, M.indexOf(D.b)); D.b = M[(i + d + M.length) % M.length]; ghi(); N.vao() },
    chon(b) { D.b = b; ghi(); if (sv.mus === false) { sv.mus = true } if (timer) N.vao(); else N.play() },
    async them(L) { let n = 0, loi = ''; for (const f of L) { if (!/^audio\//.test(f.type) && !/\.(mp3|m4a|aac|ogg|wav|flac|opus)$/i.test(f.name)) { loi = 'kieu'; continue } if (f.size > 40e6) { loi = 'to'; continue } try { const du = await f.arrayBuffer(); await kho('readwrite', s => s.add({ ten: f.name.replace(/\.[^.]+$/, '').slice(0, 80), loai: f.type || 'audio/mpeg', du })); n++ } catch (e) { loi = 'day' } } await nap(); return { n, loi } },
    async xoa(id) { try { await kho('readwrite', s => s.delete(id)) } catch (e) {} const dang = D.b === 'm' + id; await nap(); if (dang) { D.b = 0; ghi(); if (timer) N.vao() } },
    to(x) { D.to = x; ghi(); if (timer) vol(mucTo()) }, lap() { D.lap = D.lap ? 0 : 1; ghi() },
    play() { if (sv.mus === false || timer) return; try { if (!ax) { const c = new (window.AudioContext || webkitAudioContext)(); dat(c, c.destination); out.gain.value = 0 } if (ax.state === 'suspended') ax.resume(); vol(mucTo()); timer = setInterval(nhip, 180); N.vao() } catch (e) {} },
    stop() { clearInterval(timer); timer = 0; tam++; N.tat(); if (ax) vol(0, .05) },
    duck(ms) { if (!ax || !timer) return; vol(mucTo() * .26, .05); clearTimeout(N.dk); N.dk = setTimeout(() => timer && vol(mucTo(), .3), ms) },
    keu: (f0, f1, t, d, g) => am('sine', f1, t, d, g, { tu: f0, luot: d, vao: d * .2 }), get ax() { return ax }, get on() { return !!timer },
    // dựng một bài thành sóng âm để kiểm tra
    async thu(j, giay) { const c = new OfflineAudioContext(1, giay * 22050, 22050), giu = [ax, out, vang, on]; dat(c, c.destination); out.gain.value = TO; let t = .05, i = 0; const b = BAI[j]; while (t < giay - .5 && (b.goc || i < SO)) t += mot(b, i++, t); [ax, out, vang, on] = giu; return c.startRendering() }
  };
  const nhip = () => { if (!ax || document.hidden) return; const b = N.bai(); if (b.tep) return; if (at < ax.currentTime) at = ax.currentTime + .05; while (at < ax.currentTime + .5) { if (k >= (b.goc ? 64 * 8 : SO)) { at += 1.5; k = 0; if (!D.lap) { const c = D.b; D.b = (c + 1) % BAI.length; ghi(); N.bao && N.bao(); return } } at += mot(b, k++, at) } };
  document.addEventListener('visibilitychange', () => { if (!tl || !cu) return; if (document.hidden) tl.a.pause(); else if (timer) tl.a.play().catch(() => {}) });
  return N;
};
