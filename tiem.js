// Màn hình ông chủ: đi chợ nhập hàng (học từ mới, trả lời, đặt mua) và bán hàng (nghe khách, lấy món trên kệ, tính tiền).
window.makeTiem = A => {
  const { sv, SH, BIZ, P, shop, save, speak, note, fx, track, mix, txt, hero } = A, $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const root = document.createElement('section'); root.id = 'tiem'; root.hidden = true; root.setAttribute('aria-label', 'Cửa hàng của bạn');
  root.innerHTML = '<div class="t-top"></div><div class="t-bd"><div class="t-sc"></div><div class="t-pn"><div class="t-in" aria-live="polite"></div></div></div>'; document.body.append(root); const V = makeVui(root, sv);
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
  const ME = () => ({ ...(sv.hero === 'f' ? { hs: 'long', top: '#e9b23c' } : { hs: 'short', top: '#4d8fcf' }), ...sv.me, apron: 1 }), SELLER = { hs: 'bald', hair: '#4a3a3a', beard: 1, top: '#2f8f86', hat: '#e0a92e', skin: '#edbd95' };
  let id, s, st, v = 'nha', T = null, M = null, tick = 0, busy = 0;
  const W = z => sv.words[z] || (sv.words[z] = [0, 0]), learn = (z, ok) => { W(z)[ok ? 0 : 1]++; if (T) T.w[z] = Math.max(T.w[z] || 0, ok ? 0 : 1) };
  const left = () => st.stock.reduce((a, b) => a + b, 0), items = () => s.items;
  const tri = (o, vi) => `${o.py ? `<div class="py">${txt(o.py)}</div>` : ''}<div class="zh">${txt(o.zh)}</div>${vi ? `<div class="vi">${txt(o.vi)}</div>` : ''}`;
  const pn = (h, f) => { $('.t-in').innerHTML = h; $('.t-pn').scrollTop = 0; V.stopHold && V.stopHold(); if (f) for (const k in f) $$(`[data-b="${k}"]`).forEach(b => b.onclick = () => f[k](b.dataset.i == null ? b : +b.dataset.i, b)) };
  const fb = (t, ok) => { let e = $('.t-fb'); if (!e) { e = document.createElement('p'); e.setAttribute('role', 'status'); $('.t-in').append(e) } e.className = 't-fb' + (ok ? ' k' : ''); e.textContent = t; e.scrollIntoView({ block: 'nearest' }) };
  const talk = (e, zh, r) => { const ms = Math.max(700, zh.length * 230 / r); V.duck(ms + 300); if (e) V.act(e, 'talk', ms) }, mySay = (zh, r = .9) => { talk($('.t-me'), zh, r); speak(zh, hero().g, r) }, hear = `<button class="sm" data-b="hear">Nghe lại</button><button class="sm" data-b="slow">Nghe chậm</button>`;

  function top() {
    const n = Object.keys(sv.words).length, sell = v === 'ban';
    $('.t-top').innerHTML = `<span class="t-pill" id="pm"><i class="zh">元</i>${sv.money}</span><span class="t-pill opt0"><span class="zh">第${sv.days + 1}天</span></span><span class="t-pill g${sell ? ' sell0' : ''}"><i class="zh">学</i>${n} từ</span><span class="t-pill" title="Uy tín">★ ${sv.rep}</span>${sell ? `<span class="t-pill">Khách ${T.done}/${T.n}</span>` : ''}<span class="t-sp"><button class="t-pill" data-t="mu" aria-pressed="${sv.mus !== false}" aria-label="Nhạc nền">♪</button><button class="t-pill" data-t="py" aria-pressed="${!!sv.py}">Pinyin</button><button class="t-pill" data-t="x">${sell ? '<span class="zh">打烊</span> Đóng cửa' : v === 'nha' ? '<span class="zh">出去</span> Ra phố' : '<span class="zh">回去</span> Về tiệm'}</button></span>`;
    $('[data-t=py]').onclick = () => { sv.py = !sv.py; save(); document.body.classList.toggle('nopy', !sv.py); top() };
    $('[data-t=mu]').onclick = () => { sv.mus = sv.mus === false; save(); sv.mus ? V.play() : V.stop(); top() };
    $('[data-t=x]').onclick = () => { fx.tap(); if (busy) return; if (sell) endDay(); else if (v === 'nha') close(); else home() };
  }
  function set(view) { v = view; if (v === 'ban') dogX = 70; else if (dogX > 50) dogX = 6; root.dataset.v = view === 'do' ? 'so' : view; root.style.setProperty('--wall', s.wall); root.style.setProperty('--floor', s.floor); root.style.setProperty('--n', items().length); root.style.setProperty('--m', items().length > 4 ? 3 : 2); top() }

  /* ---- gian hàng ---- */
  function scene() {
    $('.t-sc').innerHTML = `<div class="t-win"></div><div class="t-floor"></div><div class="t-shelf">${items().map((x, i) => `<button class="t-g" data-i="${i}" aria-label="${x[2]}"><span class="ct"></span>${v === 'nha' ? `<span class="pz"></span>` : ''}<span class="t-two">${pic(x[0])}${pic(x[0])}</span><span class="lb"><span class="py">${x[1]}</span><span class="zh">${x[0]}</span></span></button>`).join('')}</div><div class="t-dcs"></div><button class="t-me" aria-label="Bạn, chủ cửa hàng">${veNguoi(ME(), 'ok')}</button><div class="t-ct"><span class="t-reg">¥ 0</span><b class="zh">${s.zh}</b></div><button class="t-dog" style="left:${dogX}%" aria-label="Vuốt ve chó Tiểu Phúc">${veCun()}</button>`; decor(); $('.t-dog').onclick = pet; $('.t-me').onclick = () => { if (v === 'nha') return outfit(); V.act($('.t-me'), 'jump'); fx.tap() };
    $$('.t-g').forEach(b => b.onclick = () => v === 'ban' ? take(+b.dataset.i) : price(+b.dataset.i)); shelf();
  }
  /* ---- chủ tiệm, chó Tiểu Phúc, đồ trang trí ---- */
  let dogX = 6, life = 0; const walk = (e, ms) => V.act(e, 'walk', ms);
  function meGo(x) { const e = $('.t-me'); if (!e) return; const o = parseFloat(e.style.getPropertyValue('--mx')) || 86; if (Math.abs(o - x) < 2) return; e.style.setProperty('--mx', x + '%'); e.classList.toggle('lt', x < o); walk(e, 480) }
  const xOf = e => { const a = e.getBoundingClientRect(), b = $('.t-sc').getBoundingClientRect(); return Math.max(8, Math.min(88, (a.left + a.width / 2 - b.left) / b.width * 100)) };
  function dogSay(zh, py, vi, ms = 3400) { const h = $('.t-sc'); if (!h || !$('.t-dog')) return; $('.t-db')?.remove(); const d = document.createElement('div'); d.className = 't-db'; d.innerHTML = `${zh ? `<b class="zh">${txt(zh)}</b> <span class="py">${txt(py)}</span>` : ''}<div>${txt(vi)}</div>`; h.append(d); V.act($('.t-dog'), 'talk', 900); setTimeout(() => d.remove(), ms) }
  const once = (k, ...a) => { sv.tut = sv.tut || {}; if (sv.tut[k]) return 0; sv.tut[k] = 1; save(); setTimeout(() => dogSay(...a, 6500), 500); return 1 };
  const bark = () => { note(620, 0, .07, .12, 'square'); note(430, .05, .09, .1, 'square'); note(660, .2, .07, .12, 'square'); note(450, .25, .1, .1, 'square') };
  function pet() {
    const d = $('.t-dog'); V.act(d, 'jump'); V.hearts(d, 5); bark(); if (sv.petD !== sv.days + 1) { sv.petD = sv.days + 1; const n = 1 + rnd(3); sv.money += n; save(); top(); V.coins(d, $('#pm'), n); return dogSay('汪汪！', 'Wāng wāng!', `Tiểu Phúc nhặt được ${n} 元 cho bạn!`) }
    const L = [['我喜欢你！', 'Wǒ xǐhuan nǐ!', 'Em thích bạn!'], ['我很高兴！', 'Wǒ hěn gāoxìng!', 'Em vui lắm!'], ['我想吃东西。', 'Wǒ xiǎng chī dōngxi.', 'Em muốn ăn.'], ['我们去玩儿吧！', 'Wǒmen qù wánr ba!', 'Mình đi chơi đi!'], ['老板，加油！', 'Lǎobǎn, jiāyóu!', 'Ông chủ, cố lên!']][rnd(5)]; dogSay(...L);
  }
  const alive = () => { if (document.hidden) return; const d = $('.t-dog'); if (d && !V.calm && Math.random() < .3) { const x = v === 'ban' ? 62 + rnd(13) : 2 + rnd(48); d.classList.toggle('lt', x < dogX); dogX = x; d.style.left = x + '%'; walk(d, 1500) } if (T && Math.random() < .28) { const c = T.cu[rnd(T.cu.length)]; if (c && c !== T.on && c.step === 'new') { bub(c, (c.hp < 3 ? ['快点儿吧！', '我等了很久。'] : ['你好！', '真漂亮！', '今天买什么呢？', '这个很好吃。'])[rnd(c.hp < 3 ? 2 : 4)], 2200); V.act(c.el, 'wave', 1200) } } };
  const bub = (c, t, ms) => { const b = c.el.querySelector('.bub'); if (!b) return; b.textContent = t; b.classList.add('tx'); clearTimeout(c.bt); c.bt = setTimeout(() => { if (c.el.isConnected && !c.gone) draw(c) }, ms) };
  function decor() { sv.deco = sv.deco || {}; const h = sv.deco[id] || []; $('.t-dcs').innerHTML = TRANGTRI.filter(d => h.includes(d[0])).map(d => (d[4] === 'dl' ? [1, 2] : [1]).map(k => `<button class="t-dc ${d[4]} k${k}" data-z="${d[0]}" aria-label="${d[2]}">${d[5]}</button>`).join('')).join(''); $$('.t-dc').forEach(b => b.onclick = () => { const d = TRANGTRI.find(d => d[0] === b.dataset.z); V.pop(b); mySay(d[0]); dogSay(d[0], d[1], d[2] + '.', 2200) }) }
  function decoUI() {
    const h = sv.deco[id] || (sv.deco[id] = []);
    pn(`<h2><span class="zh">装饰</span> Trang trí tiệm</h2><p class="t-tip">Tiệm đẹp thì đông khách: mỗi món được cộng 3 uy tín. Chạm vào đồ đã đặt để nghe tên.</p><div class="t-op">${TRANGTRI.map((d, i) => `<button class="opt t-pk" data-b="d" data-i="${i}" aria-pressed="${h.includes(d[0])}" ${!h.includes(d[0]) && sv.money < d[3] ? 'disabled' : ''}><span class="di">${d[5]}</span><span class="zh">${d[0]}</span><div class="py">${d[1]}</div><small>${d[2]}, ${h.includes(d[0]) ? 'đã có' : d[3] + ' 元'}</small></button>`).join('')}</div><div class="act"><button class="go" data-b="ok" style="margin-left:auto">Xong</button></div>`,
      { d: i => { const d = TRANGTRI[i]; mySay(d[0]); if (h.includes(d[0])) return; sv.money -= d[3]; h.push(d[0]); sv.rep = Math.min(100, sv.rep + 3); save(); fx.win(); decor(); top(); V.confetti(30); V.act($('.t-me'), 'jump'); decoUI(); V.pop($('.t-dc.' + d[4])); dogSay('真漂亮！', 'Zhēn piàoliang!', 'Đẹp quá!') }, ok: home });
  }
  /* ---- tạo nhân vật ---- */
  const OUT = [['skin', 'Màu da', ['#fbe0c6', '#f6cfae', '#e2ab82', '#b97a52', '#7c4a30']], ['hs', 'Kiểu tóc', [['long', 'Tóc dài'], ['bob', 'Tóc ngắn'], ['bun', 'Búi tóc'], ['tails', 'Hai bím'], ['short', 'Rẽ ngôi'], ['spiky', 'Dựng']]], ['hair', 'Màu tóc', ['#33252b', '#6b4a3a', '#a8642f', '#e0b04a', '#c8383a', '#8d8790']], ['top', 'Màu áo', ['#e9b23c', '#4d8fcf', '#d86a86', '#5fa052', '#7a4aa0', '#fff8ec']], ['hat', 'Mũ', ['', '#c8383a', '#3f8f4a', '#3a4664', '#e0a92e']], ['glass', 'Kính', [[0, 'Không'], [1, 'Có kính']]]];
  function outfit(first) {
    if (first !== 1) { set('do'); $('.t-sc').innerHTML = `<div class="t-floor"></div><button class="t-me big" aria-label="Nhân vật của bạn"></button>` }
    const m = ME(), w = $('.t-me'); w.innerHTML = veNguoi(m, 'happy'); w.onclick = () => { V.act(w, 'jump'); fx.tap() };
    const y = $('.t-pn').scrollTop; pn(`<h2><span class="zh">我的样子</span> Nhân vật của bạn</h2>${OUT.map(([k, l, a]) => `<div class="t-ot"><b>${l}</b><div>${a.map((o, i) => { const val = Array.isArray(o) ? o[0] : o, on = (m[k] || (k === 'skin' ? '#f6cfae' : k === 'hair' ? '#33252b' : k === 'glass' ? 0 : '')) === val; return Array.isArray(o) ? `<button class="sm" data-b="o" data-i="${i}" data-k="${k}" aria-pressed="${on}">${o[1]}</button>` : `<button class="sw" data-b="o" data-i="${i}" data-k="${k}" aria-pressed="${on}" aria-label="${l} ${i + 1}" style="background:${o || '#fff'}">${o ? '' : '×'}</button>` }).join('')}</div></div>`).join('')}<div class="act"><button class="sm" data-b="rnd">Ngẫu nhiên</button><button class="go" data-b="ok" style="margin-left:auto">Xong</button></div>`, {
      o: (i, b) => { const a = OUT.find(q => q[0] === b.dataset.k)[2][i]; sv.me = { ...sv.me, [b.dataset.k]: Array.isArray(a) ? a[0] : a }; upd() }, rnd: () => { sv.me = {}; OUT.forEach(([k, , a]) => { const o = a[rnd(a.length)]; sv.me[k] = Array.isArray(o) ? o[0] : o }); upd() }, ok: () => { fx.win(); mySay('我很漂亮！'); A.look(); home() } }); $('.t-pn').scrollTop = y;
    const upd = () => { save(); fx.tap(); outfit(1); V.act($('.t-me'), 'jump') };
  }
  function shelf() { const bk = T && T.on ? T.on.bk : {}; $$('.t-g').forEach((b, i) => { const n = st.stock[i] - (bk[i] || 0); b.dataset.n = Math.min(2, n); b.querySelector('.ct').textContent = n; const z = b.querySelector('.pz'); if (z) z.textContent = '¥' + st.price[i] }) }
  function home() {
    T = M = null; set('nha'); scene(); const n = left(), broke = sv.money < 20 && BIZ.every(k => !sv.own[k] || shop(k).stock.every(x => !x)), q = A.story(id);
    pn(`<h2><span class="zh">${s.zh}</span> ${s.vi} của bạn</h2><p class="t-tip">${n ? `Trong kho còn ${n} món. Chạm vào món trên kệ để nghe tên và đổi giá bán.` : 'Kệ đang trống. Đi chợ nhập hàng trước đã.'} Tiền thuê mỗi ngày bán: ${s.rent} 元.</p><div class="act"><button class="${n ? 'go' : 'sm'}" data-b="open" ${n ? '' : 'disabled'}><span class="zh">开门</span> Mở cửa bán hàng</button><button class="${n ? 'sm' : 'go'}" data-b="buy"><span class="zh">进货</span> Đi chợ nhập hàng</button>${broke ? '<button class="sm" data-b="help">Vay bố mẹ 150 元</button>' : ''}<button class="sm" data-b="deco"><span class="zh">装饰</span> Trang trí</button><button class="sm" data-b="fit"><span class="zh">换衣服</span> Đổi trang phục</button>${q ? `<button class="${A.now(id) && sv.days ? 'go' : 'sm'}" data-b="story">Luyện nói: ${q}</button>` : ''}</div>`,
      { deco: () => { fx.tap(); decoUI() }, fit: () => { fx.tap(); outfit() }, open: () => { fx.tap(); openDay() }, buy: () => { fx.tap(); market() }, help: () => { sv.money += 150; save(); fx.ok(); home(); fb('Bố mẹ cho vay thêm 150 元 vốn.', 1) }, story: () => { close(1) } }); V.act($('.t-me'), 'wave', 1300);
    if (!once('chao', '你好！', 'Nǐ hǎo!', 'Mình là Tiểu Phúc, chó con của tiệm. Chạm vào mình, vào chủ tiệm hay đồ vật xem có gì nhé!') && n && sv.days && !(sv.deco[id] || []).length) once('deco', '', '', 'Có tiền rồi thì mua đồ trang trí cho tiệm đẹp hơn nhé!');
  }
  function price(i, quiet) {
    const x = items()[i]; if (!quiet) mySay(x[0]);
    pn(`<div class="t-q">${pic(x[0])}<div>${tri({ zh: x[0], py: x[1], vi: x[2] }, 1)}<div class="vi">Nhập ${x[5]} 元, giá thị trường ${x[6]} 元</div></div></div><div class="act"><span class="pr"><button class="sm" data-b="dn" aria-label="Giảm giá">−</button><span>${st.price[i]} 元</span><button class="sm" data-b="up" aria-label="Tăng giá">+</button></span><button class="sm" data-b="say">Nghe</button><button class="go" data-b="ok" style="margin-left:auto">Xong</button></div><p class="t-tip" style="margin-top:8px">Lãi ${st.price[i] - x[5]} 元 mỗi ${(MV[x[3]] || 'món').trim()}. Giá cao hơn thị trường nhiều thì khách mặc cả.</p>`,
      { up: () => ch(1), dn: () => ch(-1), say: () => mySay(x[0]), ok: home }); const ch = d => { st.price[i] = Math.max(1, st.price[i] + d * (x[6] >= 40 ? 5 : 1)); save(); shelf(); price(i, 1) };
  }

  /* ---- đi chợ ---- */
  function market() {
    set('cho'); M = { sel: new Set(items().map((_, i) => i).filter(i => st.stock[i] < 8)), rc: [], k: 0 }; if (!M.sel.size) M.sel.add(0);
    $('.t-sc').innerHTML = `<div class="t-mk"></div><div class="t-aw"><b class="zh">批发市场</b></div><button class="t-sl" aria-label="Bác bán sỉ">${veNguoi(SELLER, 'happy')}</button><div class="t-tb"><div class="t-cr">${items().map(x => pic(x[0])).join('')}</div></div>`; V.act($('.t-sl'), 'wave', 1300); $('.t-sl').onclick = () => { V.act($('.t-sl'), 'jump'); sell(['你好，老板！', '今天的水果很好！', '便宜吧！'][rnd(3)]) }; sell('你好，老板！'); pick();
  }
  function pick() {
    pn(`<h2><span class="zh">购物单</span> Chọn món đi chợ</h2><p class="t-tip">Bạn có ${sv.money} 元. Bác bán sỉ chỉ bán cho ai gọi đúng tên tiếng Trung. Trả lời đúng ngay lần đầu được giảm 10%.</p><div class="t-op">${items().map((x, i) => `<button class="opt t-pk" data-b="t" data-i="${i}" aria-pressed="${M.sel.has(i)}">${pic(x[0])}<b>${x[2]}</b><small>nhập ${x[5]} 元, kho còn ${st.stock[i]}</small></button>`).join('')}</div><div class="act"><span class="t-tip">Đã chọn ${M.sel.size} món</span><button class="go" data-b="go" style="margin-left:auto" ${M.sel.size ? '' : 'disabled'}>Đi chợ</button></div>`,
      { t: i => { fx.tap(); M.sel.has(i) ? M.sel.delete(i) : M.sel.add(i); pick() }, go: () => { fx.tap(); M.ls = [...M.sel].sort(); M.k = 0; next() } });
  }
  const sell = (z, r = .9) => { talk($('.t-sl'), z, r); speak(z, 'm', r) };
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
    if (k === 3) mySay(x[0], .8); else sell(Q[1]);
    pn(`${hdM()}<div class="t-q">${Q[0]}<div class="say">${tri({ zh: Q[1], py: Q[2], vi: Q[3] }, 1)}</div></div><div class="t-op two">${mix(uniq).map(y => `<button class="opt" data-b="a" data-i="${ALL.findIndex(z => z[0] === y[0])}">${Q[4](y)}</button>`).join('')}</div>`, {
      hear: () => mySay(x[0], .8), a: async (i, b) => { if (busy) return; const y = ALL[i]; if (y[0] !== x[0]) { if (b.classList.contains('bad')) return; b.classList.add('bad'); M.miss++; learn(x[0], 0); fx.no(); V.act($('.t-sl'), 'no'); V.shake(b); return fb(`Đó là ${y[0]} (${y[1]}), ${y[2]}. Thử lại nhé.`) } b.classList.add('good'); if (!M.miss) learn(x[0], 1); else W(x[0]); fx.ok(); V.act($('.t-sl'), 'jump'); V.hearts(b, 6, '★'); mySay(x[0]); fb(M.miss ? 'Đúng rồi!' : 'Đúng ngay lần đầu, giảm 10%!', 1); busy = 1; await wait(1000); busy = 0; if (v === 'cho') qtyUI() } });
  }
  const cost = n => { const c = items()[M.i][5] * n; return M.miss ? c : Math.ceil(c * .9) };
  function qtyUI() {
    top(); const x = items()[M.i]; sell('您要多少？');
    pn(`${hdM()}<div class="t-q">${pic(x[0])}<div class="say">${tri({ zh: '您要多少？', py: 'Nín yào duōshao?', vi: 'Bạn muốn lấy bao nhiêu?' }, 1)}</div></div><p class="t-tip" style="margin-top:8px">Nhập ${x[5]} 元, bán ${st.price[M.i]} 元, kho còn ${st.stock[M.i]}. Nhập ít dễ hết hàng, nhập nhiều tốn vốn.</p><div class="t-op">${[3, 5, 10].map(n => { const q = qty(n, x[3], x[4]); return `<button class="opt" data-b="n" data-i="${n}" ${sv.money < cost(n) ? 'disabled' : ''}><span class="zh">${q[0]}</span><div class="py">${q[1]}</div><b>${n} ${MV[x[3]] || x[2]}</b><div class="vi">${cost(n)} 元</div></button>` }).join('')}</div><div class="act"><button class="sm" data-b="no"><span class="zh">不要</span> Bỏ qua món này</button></div>`,
      { n: n => { fx.tap(); build(n) }, no: () => { fx.tap(); M.k++; next() } });
  }
  function build(n) {
    const x = items()[M.i], q = qty(n, x[3], x[4]), qz = num(n), right = [['我', 'wǒ'], ['要', 'yào'], qz, [x[3], x[4]], [x[0], x[1]]], other = [['个', 'gè'], ['斤', 'jīn'], ['杯', 'bēi'], ['件', 'jiàn'], ['本', 'běn']].filter(m => m[0] !== x[3]), all = mix(right.concat([other[rnd(other.length)]]).map((t, i) => ({ i, z: t[0], y: t[1] }))); let put = [], miss = 0;
    pn(`${hdM()}<p class="t-tip">Nói với bác bán hàng: <b style="color:var(--ink)">“Tôi muốn ${n} ${MV[x[3]]}${x[2]}.”</b></p><div id="slot" style="margin-top:8px"></div><div id="pool"></div><div class="act"><button class="sm" data-b="hint">Gợi ý</button><button class="go" data-b="say" style="margin-left:auto">Nói</button></div>`, {
      hint: () => { let k = 0; while (put[k] && put[k].z === right[k][0]) k++; if (k >= 5) { put = put.slice(0, 5); return draw() } put = put.slice(0, k); put.push(all.find(t => t.z === right[k][0] && !put.includes(t))); miss++; draw() },
      say: () => { if (put.map(t => t.z).join() !== right.map(t => t[0]).join()) { miss++; fx.no(); V.act($('.t-sl'), 'no'); V.shake($('#slot')); return fb(put.some(t => t.z === x[3]) ? 'Thứ tự đúng: 我 + 要 + số + lượng từ + tên hàng.' : `Lượng từ của ${x[0]} là ${x[3]} (${x[4]}).`) } if (!miss) track('build'); done() } });
    const tl = t => `<button class="tile" data-i="${t.i}"><span class="py">${txt(t.y)}</span><span class="zh">${txt(t.z)}</span></button>`, draw = () => { $('#slot').innerHTML = put.map(tl).join(''); $('#pool').innerHTML = all.filter(t => !put.includes(t)).map(tl).join(''); $('[data-b=say]').disabled = put.length < 5; $('.t-fb')?.remove(); $$('#slot .tile').forEach(b => b.onclick = () => { put = put.filter(t => t.i != b.dataset.i); fx.tap(); draw() }); $$('#pool .tile').forEach(b => b.onclick = () => { const t = all.find(t => t.i == b.dataset.i); put.push(t); mySay(t.z); draw() }) }; draw();
    const done = () => { const c = cost(n); if (c > sv.money) return qtyUI(); sv.money -= c; st.stock[M.i] += n; M.rc.push([x, n, c]); W(x[0]); track('stock'); save(); const fr = $$('.t-cr .ic')[M.i]; for (let j = 0; j < Math.min(5, n); j++) V.fly(pic(x[0]), fr, $('.t-in'), { delay: j * 90, up: 40 }); top(); V.coins($('#pm'), $('.t-sl'), 4); V.act($('.t-sl'), 'jump'); coin(); const o = { zh: '我要' + q[0] + x[0] + '。', py: 'Wǒ yào ' + q[1] + ' ' + x[1] + '.', vi: `Tôi muốn ${n} ${MV[x[3]]}${x[2]}.` }; mySay(o.zh); M.k++; pn(`${`<h2><span class="zh">好的！</span> Đã mua ${n} ${MV[x[3]]}${x[2]}, hết ${c} 元</h2>`}<div class="t-hd"><div>${tri(o, 1)}</div></div><div class="act"><button class="sm" data-b="h">Nghe lại</button><button class="go" data-b="ok" style="margin-left:auto">${M.k < M.ls.length ? 'Món tiếp theo' : 'Xem phiếu nhập'}</button></div>`, { h: () => mySay(o.zh), ok: () => { fx.tap(); next() } }) };
  }
  function receipt() {
    if (!M.rc.length) return home(); const sum = M.rc.reduce((a, r) => a + r[2], 0); fx.win();
    pn(`<h2><span class="zh">进货单</span> Phiếu nhập hàng</h2><table class="t-rc">${M.rc.map(([x, n, c]) => `<tr><td>${pic(x[0])}</td><td><span class="zh">${x[0]}</span> <span class="py">${x[1]}</span><div class="vi">${x[2]}</div></td><td>×${n}, ${c} 元</td></tr>`).join('')}<tr><td colspan="2"><span class="zh">一共</span> Tổng</td><td style="color:var(--red);font-size:21px">${sum} 元</td></tr></table><p class="t-tip" style="margin-top:8px">Khách sẽ hỏi mua bằng chính những từ này.</p><div class="act"><button class="go" data-b="ok" style="margin-left:auto">Mang hàng về tiệm</button></div>`, { ok: () => { fx.tap(); home() } });
  }

  /* ---- bán hàng ---- */
  function openDay() {
    if (!left()) return; T = { n: 5 + Math.floor(sv.rep / 20), in: 0, done: 0, cu: [], on: null, rev: 0, cost: 0, sold: 0, lost: 0, cust: 0, perfect: 0, tip: 0, combo: 0, mk: sv.days && left() > 6 ? 16 + rnd(50) : -1, w: {}, look: mix(LOOK.map((_, i) => i)), t: 0 };
    set('ban'); scene(); idle(); mySay('欢迎光临！'); V.act($('.t-me'), 'wave', 1300); once('ban', '', '', 'Khách tới kìa! Chạm vào khách, nghe khách nói rồi chạm món trên kệ.'); clearInterval(tick); tick = setInterval(beat, 500); come();
  }
  const slotX = k => (innerWidth < 700 ? [36, 15, -5] : [44, 27, 10])[k];
  function come() {
    const L = LOOK[T.look[T.in % 8]], c = { L, g: L[2], bk: {}, step: 'new', miss: 0, hp: 3, t: 0 }; T.in++; T.cu.push(c); const b = c.el = document.createElement('button'); b.className = 't-cu w'; b.onclick = () => tap(c); $('.t-sc').append(b); draw(c); b.getBoundingClientRect(); line(); note(1320, 0, .2, .05); note(1050, .13, .3, .05);
  }
  const line = () => T.cu.forEach((c, k) => { const x = slotX(k) + '%'; if (c.el.style.left !== x) { c.el.style.left = x; walk(c.el, 950) } });
  function draw(c, mood = 'ok') { if (c.gone) return; c.el.className = 't-cu' + (T.on === c ? ' on' : ' w') + (c.el.classList.contains('walk') ? ' walk' : '') + (c.el.classList.contains('talk') ? ' talk' : ''); c.el.innerHTML = veNguoi(c.L[3], mood) + `<span class="bub">${c.step === 'new' || c.step === 'ask' ? '？' : '¥'}</span><span class="nm"><span class="zh">${c.L[0]}</span> <s>${'♥'.repeat(c.hp)}</s></span>`; c.el.setAttribute('aria-label', c.L[1] + (c.step === 'new' || c.step === 'ask' ? ', muốn mua hàng' : ', chờ trả tiền')) }
  function beat() {
    if (!T || document.hidden || v !== 'ban') return; T.t++; T.cu.forEach(c => { if (++c.t >= 80 && c.hp > 0) { c.t = 0; c.hp--; draw(c, c.hp ? 'ok' : 'sad') } });
    if (T.t === T.mk) monkey();
    if (T.cu.length < 3 && T.in < T.n && left() && (T.t % 16 === 0 || !T.cu.length)) come();
    if (!busy && !T.cu.length && (T.in >= T.n || !left())) endDay();
  }
  function idle() { T.on = null; meGo(86); T.cu.forEach(c => draw(c)); shelf(); pn('<p class="t-tip"><b style="color:var(--ink)">Chạm vào khách để phục vụ.</b> Dấu ？ là khách muốn mua, dấu ¥ là khách chờ trả tiền. Phục vụ nhanh và đúng thì khách cho thêm tiền.</p>') }
  function monkey() {
    const i = mix(items().map((_, i) => i).filter(i => st.stock[i] > 2))[0], t = T; if (i == null) return; const x = items()[i], b = document.createElement('button'); b.className = 't-kh'; b.setAttribute('aria-label', 'Khỉ trộm hàng, chạm để bắt'); b.innerHTML = veKhi() + `<span class="ck">${pic(x[0])}</span>`; $('.t-sc').append(b); let hit = 0; dogSay('有猴子！快抓住它！', 'Yǒu hóuzi! Kuài zhuāzhù tā!', `Có khỉ trộm ${x[2]}! Chạm vào nó 2 lần để bắt!`, 3400); bark(); [880, 660, 880, 660].forEach((f, k) => note(f, k * .12, .1, .07, 'square'));
    const an = b.animate([{ left: '-18%' }, { left: '45%', offset: .4 }, { left: '30%', offset: .55 }, { left: '105%' }], { duration: 7500, fill: 'both' }); an.onfinish = () => { b.remove(); if (T !== t) return; if (st.stock[i] > 0) st.stock[i]--; save(); shelf(); fx.no(); dogSay('哎呀！', 'Āiyā!', `Khỉ chạy mất với một ${x[2]} rồi.`) };
    b.onclick = () => { if (T !== t || hit > 1) return; hit++; V.shake(b); fx.tap(); V.hearts(b, 4, '✦'); if (hit === 1) { an.playbackRate = .45; return } an.onfinish = null; an.pause(); b.classList.add('got'); sv.money += 5; t.rev += 5; t.tip += 5; save(); top(); fx.win(); V.coins(b, $('#pm'), 5); V.fly(pic(x[0]), b, $$('.t-g')[i]); V.praise('抓到了！', 'Zhuā dào le!', 'Bắt được khỉ 猴子 (hóuzi), thưởng 5 元'); setTimeout(() => b.remove(), 900) };
  }
  function poke(c) { V.act(c.el, 'jump'); fx.tap(); V.hearts(c.el, 3); bub(c, ['哈哈！', '你好，你好！', '老板真好！'][rnd(3)], 1600) }
  function tap(c) { if (T.on === c && !busy) return poke(c); if (busy) return; const o = T.on; T.on = c; if (o) draw(o); if (c.step === 'new') { want(c); c.step = 'ask' } draw(c); V.act(c.el, 'jump'); shelf(); panel() }
  function want(c) {
    const inS = mix(items().map((_, i) => i).filter(i => st.stock[i] > 0)), none = items().map((_, i) => i).filter(i => !st.stock[i]); c.w = {};
    if (!inS.length || (T.in > 2 && none.length && Math.random() < .12)) c.w[none[rnd(none.length)]] = 1 + rnd(3); else inS.slice(0, sv.days && Math.random() < .5 ? 2 : 1).forEach(i => c.w[i] = 1 + rnd(Math.min(st.stock[i], items()[i][5] < 10 ? 5 : 2)));
    c.ks = Object.keys(c.w).map(Number); c.ks.forEach(i => T.w[items()[i][0]] = T.w[items()[i][0]] || 0); const a = c.ks.map(i => { const x = items()[i], q = qty(c.w[i], x[3], x[4]); return [q[0] + x[0], q[1] + ' ' + x[1], c.w[i] + ' ' + MV[x[3]] + x[2]] }), [fz, fy] = [['我要', 'Wǒ yào'], ['我想买', 'Wǒ xiǎng mǎi'], ['请给我', 'Qǐng gěi wǒ']][rnd(3)];
    c.o = { zh: fz + a.map(q => q[0]).join('和') + '。', py: fy + ' ' + a.map(q => q[1]).join(' hé ') + '.', vi: 'Tôi muốn mua ' + a.map(q => q[2]).join(' và ') + '.' }; c.hide = A.voice() && c.ks.every(i => (sv.words[items()[i][0]] || [0])[0] >= 3);
  }
  const say = (c, z, r = .85) => { talk(c.el, z, r); speak(z, c.g, r) }, miss = (c, t) => { c.miss++; if (c.hp) c.hp--; draw(c, 'sad'); V.act(c.el, 'no'); V.shake($('.t-ct')); fx.no(); if (T.combo > 1) dogSay('没关系，加油！', 'Méi guānxi, jiāyóu!', 'Không sao, cố lên!', 2200); T.combo = 0; fb(t) };
  const who = (c, o, more = '') => `<div class="t-hd"><div><div class="vi"><span class="zh">${c.L[0]}</span> nói:</div>${tri(o, o.sv)}</div><div class="act t-hb">${hear}${more}</div></div>`;
  const hr = (c, o) => ({ hear: () => say(c, o.zh), slow: () => say(c, o.zh, .55) });
  function panel(q) { const c = T.on; ({ ask: askUI, price: priceUI, hag: hagUI, change: changeUI })[c.step](c, q) }
  const short = c => c.ks.some(i => c.w[i] > st.stock[i]);
  function askUI(c, quiet) {
    if (!quiet) say(c, c.o.zh); for (const i in c.bk) c.bk[i] = Math.min(c.bk[i], st.stock[i]); const n = Object.keys(c.bk).filter(i => c.bk[i]);
    pn(who(c, c.hide ? { zh: '？？？', py: 'Nghe rồi lấy hàng' } : { ...c.o, sv: c.vi }, c.hide ? '<button class="sm" data-b="show">Hiện chữ</button>' : c.vi ? '' : '<button class="sm" data-b="vi">Xem nghĩa</button>') + (c.sc != null ? scaleH(c) : '') + `<div class="t-bk"${c.sc != null && !n.length ? ' hidden' : ''}>${n.length ? n.map(i => `<button data-b="rm" data-i="${i}" aria-label="Bớt một ${items()[i][2]}">${pic(items()[i][0])}×${c.bk[i]} <span class="vi">bớt</span></button>`).join('') : '<span class="t-tip">Chạm vào món khách gọi trên kệ, mỗi lần chạm là lấy một.</span>'}</div><div class="act"><button class="sm" data-b="out"><span class="zh">没有了</span> Hết hàng</button><button class="go" data-b="give" style="margin-left:auto" ${n.length ? '' : 'disabled'}><span class="zh">给您</span> Đưa hàng</button></div>`,
      { ...hr(c, c.o), show: () => { c.hide = 0; panel(1) }, vi: () => { c.vi = 1; panel(1) }, rm: i => { c.bk[i]--; fx.tap(); shelf(); panel(1) }, out: () => sold(c), give: () => give(c) }); shelf(); if (c.sc != null) scaleB(c);
  }
  /* cân hàng: giữ nút để đổ hàng lên cân, thả ra khi đủ; bấm nhanh là thêm một cân */
  const ang = w => -110 + Math.min(10, w) * 22;
  function scaleH(c) { const x = items()[c.sc], n = c.bk[c.sc] || 0; return `<div class="t-cn"><svg viewBox="0 0 100 66" aria-hidden="true"><path d="M8 60a42 42 0 1 1 84 0z" fill="#fff" stroke="#2d2233" stroke-width="3"/>${[...Array(11)].map((_, i) => `<g transform="rotate(${ang(i) * .8} 50 58)"><path d="M50 19v${i % 5 ? 5 : 9}" stroke="#2d2233" stroke-width="${i % 5 ? 1.5 : 3}"/></g>`).join('')}<g class="kim" style="transform:rotate(${ang(n) * .8}deg)"><path d="M50 58V24" stroke="#b3202a" stroke-width="4" stroke-linecap="round"/></g><circle cx="50" cy="58" r="5" fill="#b3202a"/></svg><div><span class="zh">${x[0]}</span><b class="zh" id="cnv">${num(n)[0]}斤</b></div><button class="go" data-h>Giữ để cân</button>${n ? '<button class="sm" data-b="pour">Đổ ra</button>' : ''}</div>` }
  function scaleB(c) {
    const h = $('[data-h]'), i = c.sc, base = c.bk[i] || 0, max = Math.min(10, st.stock[i]); let t0 = 0, w = base, raf = 0, last = -1; const pr = $('[data-b=pour]'); if (pr) pr.onclick = () => { c.bk[i] = 0; fx.tap(); panel(1) };
    const show = () => { $('.kim').style.transform = `rotate(${ang(w) * .8}deg)`; const n = Math.round(w); if (n !== last) { last = n; $('#cnv').textContent = num(n)[0] + '斤'; note(500 + n * 60, 0, .05, .06) } }, loop = () => { w = Math.min(max, base + Math.max(0, performance.now() - t0 - 160) / 1000 * 2.1); show(); raf = requestAnimationFrame(loop) };
    const add = n => { if (busy) return; if (n > max || (n === base && base >= max)) { fx.no(); return fb('Trên kệ không còn đủ để cân thêm. Khách cần nhiều hơn thì bấm 没有了.') } c.bk[i] = n; fx.tap(); V.fly(pic(items()[i][0]), $$('.t-g')[i], $('.t-cn')); panel(1) };
    const up = () => { if (!t0) return; const q = performance.now() - t0 < 260; t0 = 0; cancelAnimationFrame(raf); V.stopHold = null; add(q ? base + 1 : Math.max(base + (base < max ? 1 : 0), Math.round(w))) };
    h.onpointerdown = e => { if (busy) return; e.preventDefault(); try { h.setPointerCapture(e.pointerId) } catch (e) {} t0 = performance.now(); loop(); V.stopHold = () => { t0 = 0; cancelAnimationFrame(raf); V.stopHold = null } }; h.onpointerup = h.onpointercancel = up; h.oncontextmenu = e => e.preventDefault(); h.onclick = e => { if (!e.detail) add(base + 1) };
  }
  function take(i) { const c = T.on, x = items()[i]; if (busy) return; if (!c || c.step !== 'ask') { mySay(x[0]); if (!c) fb(T.cu.length ? 'Chạm vào khách trước để xem khách cần gì nhé.' : 'Khách đang đến.'); return } V.pop($$('.t-g')[i].querySelector('.t-two')); meGo(xOf($$('.t-g')[i])); if (st.stock[i] && x[3] === '斤') { if (!c.bk[i]) mySay(x[0]); c.sc = i; fx.tap(); panel(1); once('can', '', '', '斤 là nửa ký, bán theo cân. Giữ nút cho kim chạy tới đúng số khách cần rồi thả tay.'); return } c.sc = null; if ((c.bk[i] || 0) >= st.stock[i]) { fx.no(); return fb(`Kệ hết ${x[2]} rồi. Nếu không đủ hàng khách cần thì bấm 没有了.`) } c.bk[i] = (c.bk[i] || 0) + 1; fx.tap(); setTimeout(() => V.fly(pic(x[0]), $$('.t-g')[i], $('.t-bk')), 0); if (c.bk[i] === 1) mySay(x[0]); panel(1) }
  function give(c) {
    if (busy) return; const bad = Object.keys(c.bk).find(i => c.bk[i] && !c.w[i]), lack = c.ks.find(i => !c.bk[i]), num0 = c.ks.find(i => c.bk[i] !== c.w[i]); let t;
    if (bad != null) { const x = items()[bad]; t = `Khách không gọi ${x[0]} (${x[2]}). Nghe lại nhé.`; c.ks.forEach(i => !c.bk[i] && learn(items()[i][0], 0)); c.bk[bad] = 0 } else if (lack != null) t = 'Khách còn gọi một món nữa. Nghe lại nhé.'; else if (num0 != null) t = 'Đúng món rồi, nhưng sai số lượng. Nghe lại số nhé.';
    if (t) { panel(1); return miss(c, t) }
    if (!c.miss) track('listen'); c.ks.forEach(i => { if (!c.miss) learn(items()[i][0], 1); st.stock[i] -= c.w[i] }); c.ks.forEach((i, k) => { for (let j = 0; j < Math.min(3, c.w[i]); j++) V.fly(pic(items()[i][0]), $('.t-bk'), c.el, { delay: (k * 3 + j) * 80 }) }); c.sc = null; c.bk = {}; c.tot = c.ks.reduce((a, i) => a + c.w[i] * st.price[i], 0); c.step = 'price'; c.t = 0; fx.ok(); draw(c, 'happy'); V.act(c.el, 'jump'); meGo(86); shelf(); panel();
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
    const t = c.tot; c.paid = c.paid || (Math.random() < .4 ? t : [10, 20, 50, 100].find(q => q >= t) || Math.ceil(t / 100) * 100); const back = c.paid - t, [pz, py] = yuan(c.paid), o = { zh: '给你' + pz + '。', py: 'Gěi nǐ ' + py + '.', vi: `Gửi bạn ${c.paid} tệ.`, sv: 1 }; say(c, o.zh); V.fly(c.paid + ' 元', c.el, $('.t-reg'), { cls: 'cash', ms: 700 }); if (!back) return paid(c, o); let sum = 0;
    pn(who(c, o) + `<p class="t-tip" style="margin-top:8px">Hết ${t} 元, khách đưa ${c.paid} 元. <b style="color:var(--ink)">Thối lại cho đúng.</b></p><div id="money" style="margin-top:8px">${[[1, '#7d8f4e'], [5, '#7b5aa0'], [10, '#3f6fa3'], [20, '#a2632e'], [50, '#2f7d62']].map(([q, k]) => `<button class="note" data-b="m" data-i="${q}" style="background:${k};color:#fff">${q} 元</button>`).join('')}</div><div class="act"><span id="paid">0 元</span><button class="sm" data-b="clr">Lấy lại</button><button class="go" data-b="ok" disabled><span class="zh">找您钱</span> Thối tiền</button></div>`,
      { ...hr(c, o), m: (q, b) => { sum += q; coin(); V.fly(q + ' 元', b, $('#paid'), { cls: 'cash', ms: 300, up: 30 }); d() }, clr: () => { sum = 0; d() }, ok: () => { if (busy) return; if (sum !== back) return miss(c, sum < back ? 'Thối còn thiếu tiền.' : 'Thối thừa rồi. Bấm “Lấy lại” rồi thử lại.'); mySay('找您' + yuan(back)[0] + '。'); paid(c, o) } }); const d = () => { $('#paid').textContent = sum + ' 元'; $('[data-b=ok]').disabled = !sum };
  }
  async function paid(c, o) {
    let cost = 0, un = 0; c.ks.forEach(i => { cost += c.w[i] * items()[i][5]; un += c.w[i] }); if (!c.miss) T.combo++; else T.combo = 0; const tip = (!c.miss && c.hp === 3 ? Math.max(1, Math.round(c.tot * .1)) : 0) + (T.combo > 1 ? Math.min(5, T.combo) : 0); sv.money += c.tot + tip; T.rev += c.tot + tip; T.tip += tip; T.cost += cost; T.sold += un; coin(); const f = document.createElement('div'); f.className = 't-fl'; f.textContent = `+${c.tot + tip} 元`; $('.t-sc').append(f); setTimeout(() => f.remove(), 1300); V.act($('.t-me'), 'jump');
    track('sold', un); if (c.tot + tip > cost) track('profit', c.tot + tip - cost); track('serve'); if (!c.miss) { track('perfect'); T.perfect++ } sv.rep = Math.max(0, Math.min(100, sv.rep + (!c.miss ? 3 : c.miss < 3 ? 1 : -2))); top(); V.coins(c.el, $('#pm'), 6); if (!c.miss) { const [z, y] = [['很好！', 'Hěn hǎo!'], ['真棒！', 'Zhēn bàng!'], ['太好了！', 'Tài hǎo le!'], ['厉害！', 'Lìhai!'], ['完美！', 'Wánměi!']][Math.min(4, T.combo - 1)]; V.praise(z, y, T.combo > 1 ? `Đúng liên tiếp ${T.combo} khách, thưởng thêm ${Math.min(5, T.combo)} 元` : ''); if (T.combo === 3) V.confetti(40) }
    await bye(c, c.miss ? { zh: '谢谢，再见！', py: 'Xièxie, zàijiàn!', vi: 'Cảm ơn, tạm biệt!' } : { zh: '谢谢老板！你的汉语真好！', py: 'Xièxie lǎobǎn! Nǐ de Hànyǔ zhēn hǎo!', vi: 'Cảm ơn ông chủ! Tiếng Trung của bạn giỏi thật!' + (tip ? ` (thưởng thêm ${tip} 元)` : '') }, 1, 1500, o);
  }
  async function bye(c, o, happy, ms) {
    busy = 1; T.cust++; const t = T; save(); await wait(ms); if (T !== t) return; draw(c, happy ? 'happy' : 'sad'); if (happy) { V.act(c.el, 'jump'); V.hearts(c.el, 5) } c.gone = 1; clearTimeout(c.bt); c.el.querySelector('.bub').textContent = happy ? '谢谢' : '再见'; say(c, o.zh, .95); pn(`<div class="t-hd"><div><div class="vi"><span class="zh">${c.L[0]}</span> nói:</div>${tri(o, 1)}</div></div>`); await wait(1900); if (T !== t) return;
    T.cu = T.cu.filter(x => x !== c); c.el.style.left = '-45%'; c.el.classList.add('lt'); walk(c.el, 1000); setTimeout(() => c.el.remove(), 1000); T.done++; $('.t-reg').textContent = '¥ 0'; busy = 0; top(); line(); idle(); if (T.cu.length < 3 && T.in < T.n && left()) come();
  }
  function endDay() {
    clearInterval(tick); const t = T; if (!t) return; t.cu.forEach(c => { if (['price', 'hag', 'change'].includes(c.step)) c.ks.forEach(i => st.stock[i] += c.w[i]) }); if (!t.cust) { T = null; save(); return home() }
    const other = []; BIZ.filter(k => k !== id && sv.own[k]).forEach(k => { const a = shop(k); let g = 0, c = 0; for (let q = 0; q < 6; q++) { const i = rnd(a.stock.length); if (a.stock[i] && a.price[i] <= SH[k].items[i][6] * 1.2) { a.stock[i]--; g += a.price[i]; c += SH[k].items[i][5] } } if (g) { const w = Math.min(SH[k].rent, Math.floor((g - c) / 2)); sv.money += g - w; other.push([SH[k].zh, g - c - w]) } });
    const rent = Math.min(s.rent, Math.max(0, sv.money)); sv.money -= rent; sv.days++; A.nextDay(); const all = t.rev - t.cost - rent + other.reduce((a, b) => a + b[1], 0), tr = (a, b) => `<tr><td>${a}</td><td>${b}</td></tr>`, ws = Object.keys(t.w).sort((a, b) => t.w[b] - t.w[a]).map(z => ALL.find(x => x[0] === z)); T = null; save(); set('so'); fx.win();
    $('.t-sc').innerHTML = `<div class="t-floor"></div><button class="t-me big" aria-label="Bạn">${veNguoi(ME(), all >= 0 ? 'happy' : 'sad')}</button><button class="t-dog" style="left:8%" aria-label="Vuốt ve chó Tiểu Phúc">${veCun()}</button>`; $('.t-dog').onclick = pet; dogX = 8; V.act($('.t-me'), 'jump'); $('.t-me').onclick = () => V.act($('.t-me'), 'jump'); if (all > 0) V.confetti(90);
    pn(`<h2><span class="zh">打烊了</span> Hết ngày bán thứ ${sv.days}</h2><p class="t-tip">${t.cust} khách, bán ${t.sold} món, ${t.perfect} khách không sai lỗi nào${t.lost ? `, ${t.lost} khách không mua` : ''}. Uy tín ${sv.rep}/100, uy tín cao thì đông khách hơn.</p>${all > 0 && t.done > 2 ? `<div class="t-lx"><b><span class="zh">红包</span> Có lãi rồi! Chọn một bao lì xì</b><div>${[0, 1, 2].map(i => `<button data-b="lx" data-i="${i}" aria-label="Lì xì ${i + 1}">${veLiXi()}</button>`).join('')}</div></div>` : ''}<table class="sum">${tr('Doanh thu' + (t.tip ? ` (có ${t.tip} 元 khách thưởng)` : ''), t.rev + ' 元')}${tr('Tiền vốn hàng đã bán', (t.cost ? '−' : '') + t.cost + ' 元')}${tr('Tiền thuê cửa hàng', '−' + rent + ' 元')}${other.map(o => tr('Lãi từ ' + o[0] + ' (nhân viên bán)', o[1] + ' 元')).join('')}${tr(all >= 0 ? '利润 Lãi' : '亏了 Lỗ', all + ' 元')}</table>${ws.length ? `<b>Từ đã dùng hôm nay</b> <span class="t-tip">(bấm để nghe)</span><div class="words" style="margin:8px 0">${ws.map(x => `<button data-b="w" data-i="${ALL.indexOf(x)}"><span class="zh">${x[0]}</span><span class="py">${x[1]}</span><span class="vi">${x[2]}${t.w[x[0]] ? ' <b style="color:var(--red)">cần ôn</b>' : ''}</span></button>`).join('')}</div>` : ''}<div class="act"><button class="go" data-b="buy"><span class="zh">进货</span> Nhập hàng cho ngày mai</button><button class="sm" data-b="home">Về tiệm</button></div>`,
      { lx: (i, b) => liXi(b), w: i => mySay(ALL[i][0]), buy: () => { fx.tap(); market() }, home: () => { fx.tap(); home() } });
  }
  function liXi(b) {
    const n = [6, 8, 10, 12, 15, 16, 18, 20, 26, 28][rnd(10)], [z, y] = yuan(n), h = $('.t-lx'); let ok = 1; V.hearts(b, 8, '✦'); fx.ok(); mySay(z);
    h.innerHTML = `<b><span class="zh">${z}</span> <span class="py">${y}</span></b><p class="t-tip">Trong bao có bao nhiêu tiền?</p><div class="t-op">${mix([n, n + 10, n > 10 ? n - 5 : n + 3]).map(q => `<button class="opt" data-q="${q}"><b>${q} 元</b></button>`).join('')}</div>`;
    h.querySelectorAll('[data-q]').forEach(q => q.onclick = () => { if (+q.dataset.q !== n) { q.classList.add('bad'); V.shake(q); fx.no(); mySay(z, .6); ok = 0; return } const g = ok ? n : Math.ceil(n / 2); sv.money += g; save(); top(); V.coins(q, $('#pm'), 8); V.confetti(40); fx.win(); h.innerHTML = `<b><span class="zh">恭喜发财！</span> Bạn nhận ${g} 元${ok ? '' : ' (một nửa vì chọn sai lần đầu)'}.</b>` });
  }
  function open(k) { id = k; s = SH[k]; st = shop(k); busy = 0; root.hidden = false; V.play(); clearInterval(life); life = setInterval(alive, 1800); home() }
  function close(story) { clearInterval(tick); clearInterval(life); V.stop(); T = M = null; root.hidden = true; save(); A.done(id, story) }
  return { open, ALL, V, monkey: () => monkey(), root, get T() { return T }, get M() { return M }, get v() { return v } };
};
