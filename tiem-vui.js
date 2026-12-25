// Hiệu ứng vui: nhạc nền tự soạn, hàng và tiền bay, pháo giấy, chữ khen, bóng nói.
window.makeVui = (root, sv, pt) => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rnd = n => Math.floor(Math.random() * n);
  const box = e => { const r = e.getBoundingClientRect(); return [...pt(r.left + r.width / 2, r.top + r.height / 2), e.offsetWidth || 40] };
  const layer = document.createElement('div'); layer.className = 't-fx'; layer.setAttribute('aria-hidden', 'true'); root.append(layer);
  const bit = (h, cls) => { const d = document.createElement('div'); d.className = cls || ''; d.innerHTML = h; layer.append(d); return d };
  const V = {
    // bay theo đường cong từ phần tử a tới phần tử b
    fly(h, a, b, o = {}) { if (!a || !b) return; if (calm) return o.end && o.end(); const [x, y] = box(a), [u, v] = box(b), d = bit(h, 'f' + (o.cls ? ' ' + o.cls : '')), up = Math.min(y, v) - (o.up || 90), k = (p, q, r, t) => (1 - t) * (1 - t) * p + 2 * t * (1 - t) * q + t * t * r, fr = []; for (let i = 0; i <= 12; i++) { const t = i / 12; fr.push({ transform: `translate(${k(x, (x + u) / 2, u, t)}px,${k(y, up, v, t)}px) translate(-50%,-50%) rotate(${t * (o.spin == null ? 25 : o.spin)}deg) scale(${1.1 - t * (o.shrink || .35)})` }) } const an = d.animate(fr, { duration: o.ms || 480, delay: o.delay || 0, easing: 'ease-in', fill: 'both' }); an.onfinish = () => { d.remove(); o.end && o.end() } },
    coins(a, b, n = 6) { for (let i = 0; i < n; i++) V.fly('元', a, b, { cls: 'coin', delay: i * 70, up: 60 + rnd(80), spin: 360, end: i ? null : () => V.pop(b) }) },
    hearts(a, n = 5, h = '♥') { if (calm || !a) return; const [x, y, w] = box(a); for (let i = 0; i < n; i++) { const d = bit(h, 'heart'), dx = (Math.random() - .5) * w * 1.1; d.animate([{ transform: `translate(${x + dx * .4}px,${y}px) scale(.3)`, opacity: 1 }, { transform: `translate(${x + dx}px,${y - 60 - rnd(50)}px) scale(1.2)`, opacity: 0 }], { duration: 900 + rnd(400), delay: i * 70, easing: 'ease-out', fill: 'both' }).onfinish = () => d.remove() } },
    confetti(n = 70) { if (calm) return; for (let i = 0; i < n; i++) { const d = bit('', 'conf'), x = Math.random() * root.offsetWidth; d.style.background = ['#d8342f', '#ffc24a', '#4d8fcf', '#5fa052', '#f4a3b5'][i % 5]; d.animate([{ transform: `translate(${x}px,-20px) rotate(0)` }, { transform: `translate(${x + (Math.random() - .5) * 200}px,${root.offsetHeight + 20}px) rotate(${400 + rnd(700)}deg)` }], { duration: 1700 + rnd(1700), delay: rnd(500), easing: 'cubic-bezier(.3,.2,.7,1)', fill: 'both' }).onfinish = () => d.remove() } },
    praise(zh, py, more = '') { const d = bit(`<b class="zh">${zh}</b><span>${py}</span>${more ? `<em>${more}</em>` : ''}`, 'praise'); setTimeout(() => d.remove(), 1500) },
    pop(e) { e && !calm && e.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 260 }) },
    shake(e) { e && !calm && e.animate([0, -7, 7, -5, 5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 320 }) },
    // đi ngang: đặt chỗ mới ngay rồi trượt từ chỗ đang đứng tới, bắt đầu và dừng đều êm; chạy bằng card hình nên mượt
    slide(e, dx, ms) { if (!e) return; if (e.tr0) e.tr0.cancel(); e.tr0 = null; if (calm || Math.abs(dx) < 1) return; e.tr0 = e.animate([{ translate: dx + 'px 0' }, { translate: '0 0' }], { duration: ms, easing: 'cubic-bezier(.33,.08,.5,.97)' }) },
    go(e, x, ms) { if (!e) return; const o = parseFloat(e.style.left), n = e.tr0 && e.tr0.playState === 'running' ? parseFloat(getComputedStyle(e).translate) || 0 : 0; e.style.left = x + 'px'; V.slide(e, isNaN(o) ? 0 : o + n - x, ms) },
    // số bước chẵn trong quãng đường, để tay chân về đúng tư thế đứng khi dừng
    walk(e, ms, step = 560) { if (!e) return; e.style.setProperty('--st', ms / Math.max(1, Math.round(ms / step)) + 'ms'); V.act(e, 'walk', ms) },
    // cử động một lần: jump, wave, no, nod
    act(e, name, ms = 700) { if (!e) return; e.classList.remove(name); void e.offsetWidth; e.classList.add(name); clearTimeout(e['_' + name]); e['_' + name] = setTimeout(() => e.classList.remove(name), ms) }
  };
  /* nhạc: giai điệu ngũ cung tự soạn, 4 câu x 16 nốt móc đơn; số là bậc trong thang âm, -1 là nghỉ */
  let ax, out, timer, at = 0, k = 0; const SC = [0, 2, 4, 7, 9], hz = (n, b = 293.66) => b * 2 ** ((SC[((n % 5) + 5) % 5] + 12 * Math.floor(n / 5)) / 12);
  const MEL = [[4, -1, 5, 4, 2, -1, 4, -1, 1, 2, 4, 2, 1, -1, 0, -1], [2, -1, 4, 5, 7, -1, 5, 4, 5, -1, -1, 4, 2, -1, -1, -1], [7, -1, 7, 5, 4, -1, 5, 7, 9, 7, 5, 4, 5, -1, 4, -1], [2, 4, 2, 1, 0, -1, 1, 2, 4, -1, 2, 1, 0, -1, -1, -1]], BAS = [[0, 3], [1, 3], [2, 4], [0, 3]];
  const tone = (f, t, d, g, w) => { const o = ax.createOscillator(), a = ax.createGain(); o.type = w; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .008); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a).connect(out); o.start(t); o.stop(t + d + .02) };
  const beat = () => { if (!ax || document.hidden) return; if (at < ax.currentTime) at = ax.currentTime + .05; while (at < ax.currentTime + .5) { const q = Math.floor(k / 16) % 4, i = k % 16, n = MEL[q][i]; if (n >= 0) { tone(hz(n), at, .5, .5, 'triangle'); tone(hz(n) * 2, at, .22, .12, 'sine') } if (i % 4 === 0) tone(hz(BAS[q][i % 8 ? 1 : 0], 73.42), at, .5, .55, 'sine'); if (i % 4 === 2) tone(1150, at, .035, .16, 'square'); at += .19; k++ } };
  const vol = (g, t = .15) => out && out.gain.setTargetAtTime(g, ax.currentTime, t);
  V.play = () => { if (sv.mus === false || timer) return; try { if (!ax) { ax = new (window.AudioContext || webkitAudioContext)(); out = ax.createGain(); out.gain.value = .07; out.connect(ax.destination) } if (ax.state === 'suspended') ax.resume(); at = 0; vol(.07); timer = setInterval(beat, 180); beat() } catch (e) {} };
  V.stop = () => { clearInterval(timer); timer = 0; if (ax) vol(0, .05) };
  let dk; V.duck = ms => { if (!ax || !timer) return; vol(.018, .05); clearTimeout(dk); dk = setTimeout(() => timer && vol(.07, .3), ms) };
  /* tiếng nền theo giờ thật: ban ngày chim hót, ban đêm dế kêu */
  const keu = (f0, f1, t, d, g) => { const o = ax.createOscillator(), a = ax.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + d * .2); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a).connect(out); o.start(t); o.stop(t + d + .02) };
  setInterval(() => { if (!timer || !ax || document.hidden || Math.random() < .35) return; const t = ax.currentTime + .05; if (gio().dem) for (let i = 0; i < 9; i++) keu(4300, 4250, t + i * .055 + Math.floor(i / 3) * .16, .04, .16); else { const f = 2300 + rnd(900); for (let i = 0; i < 2 + rnd(3); i++) keu(f, f * (i % 2 ? .8 : 1.3), t + i * .16, .11, .2) } }, 3500);
  V.calm = calm; return V;
};
