// Màn hình ông chủ: đi chợ nhập hàng (học từ mới, trả lời, đặt mua) và bán hàng (nghe khách, lấy món trên kệ, tính tiền).
window.makeTiem = A => {
  const { sv, SH, BIZ, P, shop, save, speak, note, fx, track, mix, txt, hero } = A, $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const root = document.createElement('section'); root.id = 'tiem'; root.hidden = true; root.setAttribute('aria-label', 'Cửa hàng của bạn');
  root.innerHTML = '<div class="t-top"></div><div class="t-bd"><div class="t-sc"></div><div class="t-pn"><div class="t-in" aria-live="polite"></div></div></div>'; document.body.append(root);
  const MV = { 斤: 'cân ', 杯: 'cốc ', 朵: 'bông ', 件: 'chiếc ', 条: '', 块: 'chiếc ', 本: 'quyển ', 支: 'cây ', 棵: '', 把: '', 个: '' };
  const cap = s => s[0].toUpperCase() + s.slice(1), rnd = n => Math.floor(Math.random() * n), pic = veMon, wait = ms => new Promise(r => setTimeout(r, ms));
  const yuan = n => { const [z, y] = num(n); return n === 2 ? ['两块', 'liǎng kuài'] : [z + '块', y + ' kuài'] };
  const coin = () => { note(1200, 0, .08, .07); note(1600, .06, .1, .06) };
  const ALL = []; BIZ.forEach(b => SH[b].items.forEach(x => ALL.some(y => y[0] === x[0]) || ALL.push(x)));
  const LOOK = [
    ['小王', 'Xiǎo Wáng', 'f', { hs: 'tails', top: '#f0a840', skirt: '#6a4c93', hair: '#3a2524' }], ['老张', 'Lǎo Zhāng', 'm', { hs: 'bald', hair: '#8d8790', top: '#5b7f6b', beard: 1, skin: '#eec09a' }],
    ['李小姐', 'Lǐ xiǎojiě', 'f', { hs: 'bob', top: '#d86a86', skirt: '#3f3a5c', glass: 1 }], ['小明', 'Xiǎo Míng', 'm', { hs: 'spiky', top: '#4d8fcf', bag: '#e0a92e' }],
    ['王阿姨', 'Wáng āyí', 'f', { hs: 'bun', hair: '#6b4a3a', top: '#7a4aa0', skirt: '#2f6f6a', skin: '#efc6a2' }], ['陈先生', 'Chén xiānsheng', 'm', { hs: 'short', top: '#3a4664', glass: 1, hat: '#8a5a34' }],
    ['小雪', 'Xiǎo Xuě', 'f', { hs: 'long', top: '#bfe3f2', skirt: '#d86a86', bag: '#c8383a' }], ['大山', 'Dàshān', 'm', { hs: 'short', hair: '#a8642f', top: '#c8383a', hat: '#3f8f4a', skin: '#e2ab82' }]];
  const ME = () => ({ ...(sv.hero === 'f' ? { hs: 'long', top: '#e9b23c' } : { hs: 'short', top: '#4d8fcf' }), apron: 1 }), SELLER = { hs: 'bald', hair: '#4a3a3a', beard: 1, top: '#2f8f86', hat: '#e0a92e', skin: '#edbd95' };
  let id, s, st, v = 'nha', T = null, M = null, tick = 0, busy = 0;
  const W = z => sv.words[z] || (sv.words[z] = [0, 0]), learn = (z, ok) => { W(z)[ok ? 0 : 1]++; if (T) T.w[z] = Math.max(T.w[z] || 0, ok ? 0 : 1) };
  const left = () => st.stock.reduce((a, b) => a + b, 0), items = () => s.items;
  const tri = (o, vi) => `${o.py ? `<div class="py">${txt(o.py)}</div>` : ''}<div class="zh">${txt(o.zh)}</div>${vi ? `<div class="vi">${txt(o.vi)}</div>` : ''}`;
  const pn = (h, f) => { $('.t-in').innerHTML = h; $('.t-pn').scrollTop = 0; if (f) for (const k in f) $$(`[data-b="${k}"]`).forEach(b => b.onclick = () => f[k](b.dataset.i == null ? b : +b.dataset.i, b)) };
  const fb = (t, ok) => { let e = $('.t-fb'); if (!e) { e = document.createElement('p'); e.setAttribute('role', 'status'); $('.t-in').append(e) } e.className = 't-fb' + (ok ? ' k' : ''); e.textContent = t; e.scrollIntoView({ block: 'nearest' }) };
  const mySay = (zh, r = .9) => speak(zh, hero().g, r), hear = `<button class="sm" data-b="hear">Nghe lại</button><button class="sm" data-b="slow">Nghe chậm</button>`;

  function top() {
    const n = Object.keys(sv.words).length, sell = v === 'ban';
    $('.t-top').innerHTML = `<span class="t-pill"><i class="zh">元</i>${sv.money}</span><span class="t-pill opt0"><span class="zh">第${sv.days + 1}天</span></span><span class="t-pill g${sell ? ' sell0' : ''}"><i class="zh">学</i>${n} từ</span><span class="t-pill" title="Uy tín">★ ${sv.rep}</span>${sell ? `<span class="t-pill">Khách ${T.done}/${T.n}</span>` : ''}<span class="t-sp"><button class="t-pill" data-t="py" aria-pressed="${!!sv.py}">Pinyin</button><button class="t-pill" data-t="x">${sell ? '<span class="zh">打烊</span> Đóng cửa' : v === 'nha' ? '<span class="zh">出去</span> Ra phố' : '<span class="zh">回去</span> Về tiệm'}</button></span>`;
    $('[data-t=py]').onclick = () => { sv.py = !sv.py; save(); document.body.classList.toggle('nopy', !sv.py); top() };
    $('[data-t=x]').onclick = () => { fx.tap(); if (busy) return; if (sell) endDay(); else if (v === 'nha') close(); else home() };
  }
  function set(view) { v = view; root.dataset.v = view; root.style.setProperty('--wall', s.wall); root.style.setProperty('--floor', s.floor); root.style.setProperty('--n', items().length); root.style.setProperty('--m', items().length > 4 ? 3 : 2); top() }

  /* ---- gian hàng ---- */
  function scene() {
    $('.t-sc').innerHTML = `<div class="t-win"></div><div class="t-floor"></div><div class="t-shelf">${items().map((x, i) => `<button class="t-g" data-i="${i}" aria-label="${x[2]}"><span class="ct"></span>${v === 'nha' ? `<span class="pz"></span>` : ''}<span class="t-two">${pic(x[0])}${pic(x[0])}</span><span class="lb"><span class="py">${x[1]}</span><span class="zh">${x[0]}</span></span></button>`).join('')}</div><div class="t-me">${veNguoi(ME(), 'ok')}</div><div class="t-ct"><span class="t-reg">¥ 0</span><b class="zh">${s.zh}</b></div>`;
    $$('.t-g').forEach(b => b.onclick = () => v === 'ban' ? take(+b.dataset.i) : price(+b.dataset.i)); shelf();
  }
  function shelf() { const bk = T && T.on ? T.on.bk : {}; $$('.t-g').forEach((b, i) => { const n = st.stock[i] - (bk[i] || 0); b.dataset.n = Math.min(2, n); b.querySelector('.ct').textContent = n; const z = b.querySelector('.pz'); if (z) z.textContent = '¥' + st.price[i] }) }
  function home() {
    T = M = null; set('nha'); scene(); const n = left(), broke = sv.money < 20 && BIZ.every(k => !sv.own[k] || shop(k).stock.every(x => !x)), q = A.story(id);
    pn(`<h2><span class="zh">${s.zh}</span> ${s.vi} của bạn</h2><p class="t-tip">${n ? `Trong kho còn ${n} món. Chạm vào món trên kệ để nghe tên và đổi giá bán.` : 'Kệ đang trống. Đi chợ nhập hàng trước đã.'} Tiền thuê mỗi ngày bán: ${s.rent} 元.</p><div class="act"><button class="${n ? 'go' : 'sm'}" data-b="open" ${n ? '' : 'disabled'}><span class="zh">开门</span> Mở cửa bán hàng</button><button class="${n ? 'sm' : 'go'}" data-b="buy"><span class="zh">进货</span> Đi chợ nhập hàng</button>${broke ? '<button class="sm" data-b="help">Vay bố mẹ 150 元</button>' : ''}${q ? `<button class="${A.now(id) && sv.days ? 'go' : 'sm'}" data-b="story">Luyện nói: ${q}</button>` : ''}</div>`,
      { open: () => { fx.tap(); openDay() }, buy: () => { fx.tap(); market() }, help: () => { sv.money += 150; save(); fx.ok(); home(); fb('Bố mẹ cho vay thêm 150 元 vốn.', 1) }, story: () => { close(1) } });
  }
  function price(i, quiet) {
    const x = items()[i]; if (!quiet) mySay(x[0]);
    pn(`<div class="t-q">${pic(x[0])}<div>${tri({ zh: x[0], py: x[1], vi: x[2] }, 1)}<div class="vi">Nhập ${x[5]} 元, giá thị trường ${x[6]} 元</div></div></div><div class="act"><span class="pr"><button class="sm" data-b="dn" aria-label="Giảm giá">−</button><span>${st.price[i]} 元</span><button class="sm" data-b="up" aria-label="Tăng giá">+</button></span><button class="sm" data-b="say">Nghe</button><button class="go" data-b="ok" style="margin-left:auto">Xong</button></div><p class="t-tip" style="margin-top:8px">Lãi ${st.price[i] - x[5]} 元 mỗi ${(MV[x[3]] || 'món').trim()}. Giá cao hơn thị trường nhiều thì khách mặc cả.</p>`,
      { up: () => ch(1), dn: () => ch(-1), say: () => mySay(x[0]), ok: home }); const ch = d => { st.price[i] = Math.max(1, st.price[i] + d * (x[6] >= 40 ? 5 : 1)); save(); shelf(); price(i, 1) };
  }

  /* ---- đi chợ ---- */
  function market() {
    set('cho'); M = { sel: new Set(items().map((_, i) => i).filter(i => st.stock[i] < 8)), rc: [], k: 0 }; if (!M.sel.size) M.sel.add(0);
    $('.t-sc').innerHTML = `<div class="t-mk"></div><div class="t-aw"><b class="zh">批发市场</b></div><div class="t-sl">${veNguoi(SELLER, 'happy')}</div><div class="t-tb"><div class="t-cr">${items().map(x => pic(x[0])).join('')}</div></div>`; pick();
  }
  function pick() {
    pn(`<h2><span class="zh">购物单</span> Chọn món đi chợ</h2><p class="t-tip">Bạn có ${sv.money} 元. Bác bán sỉ chỉ bán cho ai gọi đúng tên tiếng Trung. Trả lời đúng ngay lần đầu được giảm 10%.</p><div class="t-op">${items().map((x, i) => `<button class="opt t-pk" data-b="t" data-i="${i}" aria-pressed="${M.sel.has(i)}">${pic(x[0])}<b>${x[2]}</b><small>nhập ${x[5]} 元, kho còn ${st.stock[i]}</small></button>`).join('')}</div><div class="act"><span class="t-tip">Đã chọn ${M.sel.size} món</span><button class="go" data-b="go" style="margin-left:auto" ${M.sel.size ? '' : 'disabled'}>Đi chợ</button></div>`,
      { t: i => { fx.tap(); M.sel.has(i) ? M.sel.delete(i) : M.sel.add(i); pick() }, go: () => { fx.tap(); M.ls = [...M.sel].sort(); M.k = 0; next() } });
  }
  const hdM = () => `<h2><span class="zh">进货</span> Nhập hàng, món ${M.k + 1}/${M.ls.length}</h2>`;
  function next() {
    if (M.k >= M.ls.length) return receipt(); M.i = M.ls[M.k]; M.miss = 0; const x = items()[M.i]; $$('.t-cr .ic').forEach((e, i) => e.classList.toggle('f', i === M.i));
    if (sv.words[x[0]]) return M.k % 2 || A.need('build') ? qtyUI() : quiz();
    mySay(x[0], .8); pn(`${hdM()}<div class="t-nw"><div class="vi">Từ mới</div>${pic(x[0])}<div class="py">${x[1]}</div><div class="zh">${x[0]}</div><div class="vi">${x[2]}</div><div class="act" style="justify-content:center"><button class="sm" data-b="hear">Nghe lại</button><button class="go" data-b="ok">Nhớ rồi, nhập hàng</button></div></div>`, { hear: () => mySay(x[0], .8), ok: () => { fx.tap(); quiz() } });
  }
  function quiz() {
    const x = items()[M.i], uniq = [x]; for (const y of mix(items().filter(y => y !== x)).concat(mix(ALL))) if (uniq.length < 4 && !uniq.some(u => u[0] === y[0] || u[2] === y[2])) uniq.push(y);
    let k = (M.k + sv.days) % 4; if (k === 3 && !A.voice()) k = 0; const Q = [
      [pic(x[0]), '这是什么？', 'Zhè shì shénme?', 'Đây là gì?', y => `<span class="zh">${y[0]}</span><div class="py">${y[1]}</div>`],
      [`<span class="big">${x[1]}</span>`, '是哪个？', 'Shì nǎge?', 'Phiên âm này là chữ nào?', y => `<span class="zh">${y[0]}</span>`],
      [`<span class="big zh" style="font-size:${x[0].length > 2 ? 22 : 28}px">${x[0]}</span>`, '这是什么？', 'Zhè shì shénme?', 'Chữ này nghĩa là gì?', y => `<b>${y[2]}</b>`],
      ['<button class="big sm" data-b="hear" style="font-size:15px">Nghe lại</button>', '你听到什么？', 'Nǐ tīngdào shénme?', 'Bạn nghe thấy món nào?', y => pic(y[0]) + `<b>${y[2]}</b>`]][k];
    if (k === 3) mySay(x[0], .8); else speak(Q[1], 'm');
    pn(`${hdM()}<div class="t-q">${Q[0]}<div class="say">${tri({ zh: Q[1], py: Q[2], vi: Q[3] }, 1)}</div></div><div class="t-op two">${mix(uniq).map(y => `<button class="opt" data-b="a" data-i="${ALL.findIndex(z => z[0] === y[0])}">${Q[4](y)}</button>`).join('')}</div>`, {
      hear: () => mySay(x[0], .8), a: async (i, b) => { if (busy) return; const y = ALL[i]; if (y[0] !== x[0]) { if (b.classList.contains('bad')) return; b.classList.add('bad'); M.miss++; learn(x[0], 0); fx.no(); return fb(`Đó là ${y[0]} (${y[1]}), ${y[2]}. Thử lại nhé.`) } b.classList.add('good'); if (!M.miss) learn(x[0], 1); else W(x[0]); fx.ok(); mySay(x[0]); fb(M.miss ? 'Đúng rồi!' : 'Đúng ngay lần đầu, giảm 10%!', 1); busy = 1; await wait(1000); busy = 0; if (v === 'cho') qtyUI() } });
  }
  const cost = n => { const c = items()[M.i][5] * n; return M.miss ? c : Math.ceil(c * .9) };
  function qtyUI() {
    top(); const x = items()[M.i]; speak('您要多少？', 'm');
    pn(`${hdM()}<div class="t-q">${pic(x[0])}<div class="say">${tri({ zh: '您要多少？', py: 'Nín yào duōshao?', vi: 'Bạn muốn lấy bao nhiêu?' }, 1)}</div></div><p class="t-tip" style="margin-top:8px">Nhập ${x[5]} 元, bán ${st.price[M.i]} 元, kho còn ${st.stock[M.i]}. Nhập ít dễ hết hàng, nhập nhiều tốn vốn.</p><div class="t-op">${[3, 5, 10].map(n => { const q = qty(n, x[3], x[4]); return `<button class="opt" data-b="n" data-i="${n}" ${sv.money < cost(n) ? 'disabled' : ''}><span class="zh">${q[0]}</span><div class="py">${q[1]}</div><b>${n} ${MV[x[3]] || x[2]}</b><div class="vi">${cost(n)} 元</div></button>` }).join('')}</div><div class="act"><button class="sm" data-b="no"><span class="zh">不要</span> Bỏ qua món này</button></div>`,
      { n: n => { fx.tap(); build(n) }, no: () => { fx.tap(); M.k++; next() } });
  }
  function build(n) {
    const x = items()[M.i], q = qty(n, x[3], x[4]), qz = num(n), right = [['我', 'wǒ'], ['要', 'yào'], qz, [x[3], x[4]], [x[0], x[1]]], other = [['个', 'gè'], ['斤', 'jīn'], ['杯', 'bēi'], ['件', 'jiàn'], ['本', 'běn']].filter(m => m[0] !== x[3]), all = mix(right.concat([other[rnd(other.length)]]).map((t, i) => ({ i, z: t[0], y: t[1] }))); let put = [], miss = 0;
    pn(`${hdM()}<p class="t-tip">Nói với bác bán hàng: <b style="color:var(--ink)">“Tôi muốn ${n} ${MV[x[3]]}${x[2]}.”</b></p><div id="slot" style="margin-top:8px"></div><div id="pool"></div><div class="act"><button class="sm" data-b="hint">Gợi ý</button><button class="go" data-b="say" style="margin-left:auto">Nói</button></div>`, {
      hint: () => { let k = 0; while (put[k] && put[k].z === right[k][0]) k++; if (k >= 5) { put = put.slice(0, 5); return draw() } put = put.slice(0, k); put.push(all.find(t => t.z === right[k][0] && !put.includes(t))); miss++; draw() },
      say: () => { if (put.map(t => t.z).join() !== right.map(t => t[0]).join()) { miss++; fx.no(); return fb(put.some(t => t.z === x[3]) ? 'Thứ tự đúng: 我 + 要 + số + lượng từ + tên hàng.' : `Lượng từ của ${x[0]} là ${x[3]} (${x[4]}).`) } if (!miss) track('build'); done() } });
    const tl = t => `<button class="tile" data-i="${t.i}"><span class="py">${txt(t.y)}</span><span class="zh">${txt(t.z)}</span></button>`, draw = () => { $('#slot').innerHTML = put.map(tl).join(''); $('#pool').innerHTML = all.filter(t => !put.includes(t)).map(tl).join(''); $('[data-b=say]').disabled = put.length < 5; $('.t-fb')?.remove(); $$('#slot .tile').forEach(b => b.onclick = () => { put = put.filter(t => t.i != b.dataset.i); fx.tap(); draw() }); $$('#pool .tile').forEach(b => b.onclick = () => { const t = all.find(t => t.i == b.dataset.i); put.push(t); mySay(t.z); draw() }) }; draw();
    const done = () => { const c = cost(n); if (c > sv.money) return qtyUI(); sv.money -= c; st.stock[M.i] += n; M.rc.push([x, n, c]); W(x[0]); track('stock'); save(); top(); coin(); const o = { zh: '我要' + q[0] + x[0] + '。', py: 'Wǒ yào ' + q[1] + ' ' + x[1] + '.', vi: `Tôi muốn ${n} ${MV[x[3]]}${x[2]}.` }; mySay(o.zh); M.k++; pn(`${`<h2><span class="zh">好的！</span> Đã mua ${n} ${MV[x[3]]}${x[2]}, hết ${c} 元</h2>`}<div class="t-hd"><div>${tri(o, 1)}</div></div><div class="act"><button class="sm" data-b="h">Nghe lại</button><button class="go" data-b="ok" style="margin-left:auto">${M.k < M.ls.length ? 'Món tiếp theo' : 'Xem phiếu nhập'}</button></div>`, { h: () => mySay(o.zh), ok: () => { fx.tap(); next() } }) };
  }
  function receipt() {
    if (!M.rc.length) return home(); const sum = M.rc.reduce((a, r) => a + r[2], 0); fx.win();
    pn(`<h2><span class="zh">进货单</span> Phiếu nhập hàng</h2><table class="t-rc">${M.rc.map(([x, n, c]) => `<tr><td>${pic(x[0])}</td><td><span class="zh">${x[0]}</span> <span class="py">${x[1]}</span><div class="vi">${x[2]}</div></td><td>×${n}, ${c} 元</td></tr>`).join('')}<tr><td colspan="2"><span class="zh">一共</span> Tổng</td><td style="color:var(--red);font-size:21px">${sum} 元</td></tr></table><p class="t-tip" style="margin-top:8px">Khách sẽ hỏi mua bằng chính những từ này.</p><div class="act"><button class="go" data-b="ok" style="margin-left:auto">Mang hàng về tiệm</button></div>`, { ok: () => { fx.tap(); home() } });
  }

  /* ---- bán hàng ---- */
  function openDay() {
    if (!left()) return; T = { n: 5 + Math.floor(sv.rep / 20), in: 0, done: 0, cu: [], on: null, rev: 0, cost: 0, sold: 0, lost: 0, cust: 0, perfect: 0, tip: 0, w: {}, look: mix(LOOK.map((_, i) => i)), t: 0 };
    set('ban'); scene(); idle(); mySay('欢迎光临！'); clearInterval(tick); tick = setInterval(beat, 500); come();
  }
  const slotX = k => (innerWidth < 700 ? [36, 15, -5] : [44, 27, 10])[k];
  function come() {
    const L = LOOK[T.look[T.in % 8]], c = { L, g: L[2], bk: {}, step: 'new', miss: 0, hp: 3, t: 0 }; T.in++; T.cu.push(c); const b = c.el = document.createElement('button'); b.className = 't-cu w'; b.onclick = () => tap(c); $('.t-sc').append(b); draw(c); b.getBoundingClientRect(); line(); note(1320, 0, .2, .05); note(1050, .13, .3, .05);
  }
  const line = () => T.cu.forEach((c, k) => c.el.style.left = slotX(k) + '%');
  function draw(c, mood = 'ok') { c.el.className = 't-cu' + (T.on === c ? ' on' : ' w'); c.el.innerHTML = veNguoi(c.L[3], mood) + `<span class="bub">${c.step === 'new' || c.step === 'ask' ? '？' : '¥'}</span><span class="nm"><span class="zh">${c.L[0]}</span> <s>${'♥'.repeat(c.hp)}</s></span>`; c.el.setAttribute('aria-label', c.L[1] + (c.step === 'new' || c.step === 'ask' ? ', muốn mua hàng' : ', chờ trả tiền')) }
  function beat() {
    if (!T || document.hidden || v !== 'ban') return; T.t++; T.cu.forEach(c => { if (++c.t >= 80 && c.hp > 0) { c.t = 0; c.hp--; draw(c, c.hp ? 'ok' : 'sad') } });
    if (T.cu.length < 3 && T.in < T.n && left() && (T.t % 16 === 0 || !T.cu.length)) come();
    if (!busy && !T.cu.length && (T.in >= T.n || !left())) endDay();
  }
  function idle() { T.on = null; T.cu.forEach(c => draw(c)); shelf(); pn('<p class="t-tip"><b style="color:var(--ink)">Chạm vào khách để phục vụ.</b> Dấu ？ là khách muốn mua, dấu ¥ là khách chờ trả tiền. Phục vụ nhanh và đúng thì khách cho thêm tiền.</p>') }
  function tap(c) { if (busy || T.on === c) return; const o = T.on; T.on = c; if (o) draw(o); if (c.step === 'new') { want(c); c.step = 'ask' } draw(c); shelf(); panel() }
  function want(c) {
    const inS = mix(items().map((_, i) => i).filter(i => st.stock[i] > 0)), none = items().map((_, i) => i).filter(i => !st.stock[i]); c.w = {};
    if (!inS.length || (T.in > 2 && none.length && Math.random() < .12)) c.w[none[rnd(none.length)]] = 1 + rnd(3); else inS.slice(0, sv.days && Math.random() < .5 ? 2 : 1).forEach(i => c.w[i] = 1 + rnd(Math.min(st.stock[i], items()[i][5] < 10 ? 5 : 2)));
    c.ks = Object.keys(c.w).map(Number); c.ks.forEach(i => T.w[items()[i][0]] = T.w[items()[i][0]] || 0); const a = c.ks.map(i => { const x = items()[i], q = qty(c.w[i], x[3], x[4]); return [q[0] + x[0], q[1] + ' ' + x[1], c.w[i] + ' ' + MV[x[3]] + x[2]] }), [fz, fy] = [['我要', 'Wǒ yào'], ['我想买', 'Wǒ xiǎng mǎi'], ['请给我', 'Qǐng gěi wǒ']][rnd(3)];
    c.o = { zh: fz + a.map(q => q[0]).join('和') + '。', py: fy + ' ' + a.map(q => q[1]).join(' hé ') + '.', vi: 'Tôi muốn mua ' + a.map(q => q[2]).join(' và ') + '.' }; c.hide = A.voice() && c.ks.every(i => (sv.words[items()[i][0]] || [0])[0] >= 3);
  }
  const say = (c, z, r = .85) => speak(z, c.g, r), miss = (c, t) => { c.miss++; if (c.hp) c.hp--; draw(c, 'sad'); fx.no(); fb(t) };
  const who = (c, o, more = '') => `<div class="t-hd"><div><div class="vi"><span class="zh">${c.L[0]}</span> nói:</div>${tri(o, o.sv)}</div><div class="act t-hb">${hear}${more}</div></div>`;
  const hr = (c, o) => ({ hear: () => say(c, o.zh), slow: () => say(c, o.zh, .55) });
  function panel(q) { const c = T.on; ({ ask: askUI, price: priceUI, hag: hagUI, change: changeUI })[c.step](c, q) }
  const short = c => c.ks.some(i => c.w[i] > st.stock[i]);
  function askUI(c, quiet) {
    if (!quiet) say(c, c.o.zh); for (const i in c.bk) c.bk[i] = Math.min(c.bk[i], st.stock[i]); const n = Object.keys(c.bk).filter(i => c.bk[i]);
    pn(who(c, c.hide ? { zh: '？？？', py: 'Nghe rồi lấy hàng' } : { ...c.o, sv: c.vi }, c.hide ? '<button class="sm" data-b="show">Hiện chữ</button>' : c.vi ? '' : '<button class="sm" data-b="vi">Xem nghĩa</button>') + `<div class="t-bk">${n.length ? n.map(i => `<button data-b="rm" data-i="${i}" aria-label="Bớt một ${items()[i][2]}">${pic(items()[i][0])}×${c.bk[i]} <span class="vi">bớt</span></button>`).join('') : '<span class="t-tip">Chạm vào món khách gọi trên kệ, mỗi lần chạm là lấy một.</span>'}</div><div class="act"><button class="sm" data-b="out"><span class="zh">没有了</span> Hết hàng</button><button class="go" data-b="give" style="margin-left:auto" ${n.length ? '' : 'disabled'}><span class="zh">给您</span> Đưa hàng</button></div>`,
      { ...hr(c, c.o), show: () => { c.hide = 0; panel(1) }, vi: () => { c.vi = 1; panel(1) }, rm: i => { c.bk[i]--; fx.tap(); shelf(); panel(1) }, out: () => sold(c), give: () => give(c) }); shelf();
  }
  function take(i) { const c = T.on, x = items()[i]; if (busy) return; if (!c || c.step !== 'ask') { mySay(x[0]); if (!c) fb(T.cu.length ? 'Chạm vào khách trước để xem khách cần gì nhé.' : 'Khách đang đến.'); return } if ((c.bk[i] || 0) >= st.stock[i]) { fx.no(); return fb(`Kệ hết ${x[2]} rồi. Nếu không đủ hàng khách cần thì bấm 没有了.`) } c.bk[i] = (c.bk[i] || 0) + 1; fx.tap(); if (c.bk[i] === 1) mySay(x[0]); panel(1) }
  function give(c) {
    if (busy) return; const bad = Object.keys(c.bk).find(i => c.bk[i] && !c.w[i]), lack = c.ks.find(i => !c.bk[i]), num0 = c.ks.find(i => c.bk[i] !== c.w[i]); let t;
    if (bad != null) { const x = items()[bad]; t = `Khách không gọi ${x[0]} (${x[2]}). Nghe lại nhé.`; c.ks.forEach(i => !c.bk[i] && learn(items()[i][0], 0)); c.bk[bad] = 0 } else if (lack != null) t = 'Khách còn gọi một món nữa. Nghe lại nhé.'; else if (num0 != null) t = 'Đúng món rồi, nhưng sai số lượng. Nghe lại số nhé.';
    if (t) { panel(1); return miss(c, t) }
    if (!c.miss) track('listen'); c.ks.forEach(i => { if (!c.miss) learn(items()[i][0], 1); st.stock[i] -= c.w[i] }); c.bk = {}; c.tot = c.ks.reduce((a, i) => a + c.w[i] * st.price[i], 0); c.step = 'price'; c.t = 0; fx.ok(); draw(c); shelf(); panel();
  }
  async function sold(c) {
    if (busy) return; if (!short(c)) return miss(c, 'Trên kệ vẫn đủ món khách cần mà. Nghe lại nhé.'); const x = items()[c.ks.find(i => c.w[i] > st.stock[i])]; T.lost++; mySay('对不起，' + x[0] + '没有了。'); await bye(c, { zh: '没关系，再见！', py: 'Méi guānxi, zàijiàn!', vi: 'Không sao, tạm biệt!' }, 0, 1900);
  }
  function priceUI(c) {
    const o = { zh: '多少钱？', py: 'Duōshao qián?', vi: 'Bao nhiêu tiền?', sv: 1 }, t = c.tot, calc = c.ks.map(i => `${c.w[i]} × ${st.price[i]}`).join(' + '), opt = [t, ...mix([t + 10, t - 10, t + 1, t - 1, t + 5, t * 2]).filter((q, i, a) => q > 0 && q !== t && a.indexOf(q) === i).slice(0, 2)]; say(c, o.zh); $('.t-reg').textContent = calc;
    pn(who(c, o) + `<p class="t-tip" style="margin-top:8px">Tính tiền rồi nói giá: <b style="color:var(--ink)">${calc}</b></p><div class="t-op">${mix(opt).map(q => { const [z, y] = yuan(q); return `<button class="opt" data-b="a" data-i="${q}"><span class="zh">${z}</span><div class="py">${y}</div></button>` }).join('')}</div>`, { ...hr(c, o), a: (q, b) => {
      if (busy) return; if (q !== t) { if (b.classList.contains('bad')) return; b.classList.add('bad'); return miss(c, `${yuan(q)[0]} là ${q} 元. Tính lại: ${calc} = ?`) } b.classList.add('good'); $('.t-reg').textContent = '¥ ' + t; mySay(yuan(t)[0] + '。'); const mk = c.ks.reduce((a, i) => a + c.w[i] * items()[i][6], 0); c.mk = mk; go(c, t > mk * 1.2 ? 'hag' : 'change') } });
  }
  async function go(c, step) { fx.ok(); busy = 1; await wait(1100); busy = 0; if (!T || !T.cu.includes(c)) return; c.step = step; draw(c); if (T.on === c) panel() }
  function hagUI(c) {
    const o = { zh: '太贵了！便宜一点儿吧。', py: 'Tài guì le! Piányi yìdiǎnr ba.', vi: 'Đắt quá! Rẻ một chút đi.', sv: 1 }, low = Math.max(1, Math.round(c.tot * .85)), [z, y] = yuan(low); say(c, o.zh);
    pn(who(c, o) + `<div class="t-op two"><button class="opt" data-b="y"><span class="zh">好吧，${z}。</span><div class="py">Hǎo ba, ${y}.</div><div class="vi">Thôi được, ${low} tệ.</div></button><button class="opt" data-b="n"><span class="zh">对不起，不能便宜。</span><div class="py">Duìbuqǐ, bù néng piányi.</div><div class="vi">Xin lỗi, không bớt được.</div></button></div>`, { ...hr(c, o), y: () => { if (busy) return; mySay('好吧，' + z + '。'); c.tot = low; go(c, 'change') }, n: async () => {
      if (busy) return; mySay('对不起，不能便宜。'); if (c.tot <= c.mk * 1.6 && Math.random() < .5) return go(c, 'change'); c.ks.forEach(i => st.stock[i] += c.w[i]); shelf(); T.lost++; await bye(c, { zh: '那我不买了，再见！', py: 'Nà wǒ bù mǎi le, zàijiàn!', vi: 'Vậy tôi không mua nữa, tạm biệt!' }, 0, 1700) } });
  }
  function changeUI(c) {
    const t = c.tot; c.paid = c.paid || (Math.random() < .4 ? t : [10, 20, 50, 100].find(q => q >= t) || Math.ceil(t / 100) * 100); const back = c.paid - t, [pz, py] = yuan(c.paid), o = { zh: '给你' + pz + '。', py: 'Gěi nǐ ' + py + '.', vi: `Gửi bạn ${c.paid} tệ.`, sv: 1 }; say(c, o.zh); if (!back) return paid(c, o); let sum = 0;
    pn(who(c, o) + `<p class="t-tip" style="margin-top:8px">Hết ${t} 元, khách đưa ${c.paid} 元. <b style="color:var(--ink)">Thối lại cho đúng.</b></p><div id="money" style="margin-top:8px">${[[1, '#7d8f4e'], [5, '#7b5aa0'], [10, '#3f6fa3'], [20, '#a2632e'], [50, '#2f7d62']].map(([q, k]) => `<button class="note" data-b="m" data-i="${q}" style="background:${k};color:#fff">${q} 元</button>`).join('')}</div><div class="act"><span id="paid">0 元</span><button class="sm" data-b="clr">Lấy lại</button><button class="go" data-b="ok" disabled><span class="zh">找您钱</span> Thối tiền</button></div>`,
      { ...hr(c, o), m: q => { sum += q; coin(); d() }, clr: () => { sum = 0; d() }, ok: () => { if (busy) return; if (sum !== back) return miss(c, sum < back ? 'Thối còn thiếu tiền.' : 'Thối thừa rồi. Bấm “Lấy lại” rồi thử lại.'); mySay('找您' + yuan(back)[0] + '。'); paid(c, o) } }); const d = () => { $('#paid').textContent = sum + ' 元'; $('[data-b=ok]').disabled = !sum };
  }
  async function paid(c, o) {
    let cost = 0, un = 0; c.ks.forEach(i => { cost += c.w[i] * items()[i][5]; un += c.w[i] }); const tip = !c.miss && c.hp === 3 ? Math.max(1, Math.round(c.tot * .1)) : 0; sv.money += c.tot + tip; T.rev += c.tot + tip; T.tip += tip; T.cost += cost; T.sold += un; coin(); const f = document.createElement('div'); f.className = 't-fl'; f.textContent = `+${c.tot + tip} 元`; $('.t-sc').append(f); setTimeout(() => f.remove(), 1300);
    track('sold', un); if (c.tot + tip > cost) track('profit', c.tot + tip - cost); track('serve'); if (!c.miss) { track('perfect'); T.perfect++ } sv.rep = Math.max(0, Math.min(100, sv.rep + (!c.miss ? 3 : c.miss < 3 ? 1 : -2))); top();
    await bye(c, c.miss ? { zh: '谢谢，再见！', py: 'Xièxie, zàijiàn!', vi: 'Cảm ơn, tạm biệt!' } : { zh: '谢谢老板！你的汉语真好！', py: 'Xièxie lǎobǎn! Nǐ de Hànyǔ zhēn hǎo!', vi: 'Cảm ơn ông chủ! Tiếng Trung của bạn giỏi thật!' + (tip ? ` (thưởng thêm ${tip} 元)` : '') }, 1, 1500, o);
  }
  async function bye(c, o, happy, ms) {
    busy = 1; T.cust++; const t = T; save(); await wait(ms); if (T !== t) return; draw(c, happy ? 'happy' : 'sad'); c.el.querySelector('.bub').textContent = happy ? '谢谢' : '再见'; say(c, o.zh, .95); pn(`<div class="t-hd"><div><div class="vi"><span class="zh">${c.L[0]}</span> nói:</div>${tri(o, 1)}</div></div>`); await wait(1900); if (T !== t) return;
    T.cu = T.cu.filter(x => x !== c); c.el.style.left = '-45%'; setTimeout(() => c.el.remove(), 1000); T.done++; $('.t-reg').textContent = '¥ 0'; busy = 0; top(); line(); idle(); if (T.cu.length < 3 && T.in < T.n && left()) come();
  }
  function endDay() {
    clearInterval(tick); const t = T; if (!t) return; t.cu.forEach(c => { if (['price', 'hag', 'change'].includes(c.step)) c.ks.forEach(i => st.stock[i] += c.w[i]) }); if (!t.cust) { T = null; save(); return home() }
    const other = []; BIZ.filter(k => k !== id && sv.own[k]).forEach(k => { const a = shop(k); let g = 0, c = 0; for (let q = 0; q < 6; q++) { const i = rnd(a.stock.length); if (a.stock[i] && a.price[i] <= SH[k].items[i][6] * 1.2) { a.stock[i]--; g += a.price[i]; c += SH[k].items[i][5] } } if (g) { const w = Math.min(SH[k].rent, Math.floor((g - c) / 2)); sv.money += g - w; other.push([SH[k].zh, g - c - w]) } });
    const rent = Math.min(s.rent, Math.max(0, sv.money)); sv.money -= rent; sv.days++; A.nextDay(); const all = t.rev - t.cost - rent + other.reduce((a, b) => a + b[1], 0), tr = (a, b) => `<tr><td>${a}</td><td>${b}</td></tr>`, ws = Object.keys(t.w).sort((a, b) => t.w[b] - t.w[a]).map(z => ALL.find(x => x[0] === z)); T = null; save(); set('so'); fx.win();
    $('.t-sc').innerHTML = `<div class="t-floor"></div><div class="t-me" style="right:auto;left:50%;transform:translateX(-50%);height:min(82cqh,90cqw);bottom:4%">${veNguoi(ME(), all >= 0 ? 'happy' : 'sad')}</div>`;
    pn(`<h2><span class="zh">打烊了</span> Hết ngày bán thứ ${sv.days}</h2><p class="t-tip">${t.cust} khách, bán ${t.sold} món, ${t.perfect} khách không sai lỗi nào${t.lost ? `, ${t.lost} khách không mua` : ''}. Uy tín ${sv.rep}/100, uy tín cao thì đông khách hơn.</p><table class="sum">${tr('Doanh thu' + (t.tip ? ` (có ${t.tip} 元 khách thưởng)` : ''), t.rev + ' 元')}${tr('Tiền vốn hàng đã bán', (t.cost ? '−' : '') + t.cost + ' 元')}${tr('Tiền thuê cửa hàng', '−' + rent + ' 元')}${other.map(o => tr('Lãi từ ' + o[0] + ' (nhân viên bán)', o[1] + ' 元')).join('')}${tr(all >= 0 ? '利润 Lãi' : '亏了 Lỗ', all + ' 元')}</table>${ws.length ? `<b>Từ đã dùng hôm nay</b> <span class="t-tip">(bấm để nghe)</span><div class="words" style="margin:8px 0">${ws.map(x => `<button data-b="w" data-i="${ALL.indexOf(x)}"><span class="zh">${x[0]}</span><span class="py">${x[1]}</span><span class="vi">${x[2]}${t.w[x[0]] ? ' <b style="color:var(--red)">cần ôn</b>' : ''}</span></button>`).join('')}</div>` : ''}<div class="act"><button class="go" data-b="buy"><span class="zh">进货</span> Nhập hàng cho ngày mai</button><button class="sm" data-b="home">Về tiệm</button></div>`,
      { w: i => mySay(ALL[i][0]), buy: () => { fx.tap(); market() }, home: () => { fx.tap(); home() } });
  }
  function open(k) { id = k; s = SH[k]; st = shop(k); busy = 0; root.hidden = false; home() }
  function close(story) { clearInterval(tick); T = M = null; root.hidden = true; save(); A.done(id, story) }
  return { open, ALL, root, get T() { return T }, get M() { return M }, get v() { return v } };
};
