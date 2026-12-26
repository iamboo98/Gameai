// Cửa hàng chung: nhiều người đang online vào cùng một phòng, thấy nhau và cùng phục vụ khách.
// Khách và đơn hàng được tính từ giờ máy chủ nên máy nào cũng thấy giống nhau, chỉ gửi đi: chỗ đứng, câu nói (số thứ tự) và ai đã lấy món nào.
// Mọi thứ nhận từ người khác đều là số hoặc chữ đã kiểm tra, không đưa thẳng vào trang.
window.LUAT_CHUNG = { D: 30000, VONG: 20, DICH: 8, MAX: 8, PHONG: 5 }; // mỗi đơn 30 giây, một vòng 20 đơn, đích 8 đơn, 8 người một phòng, 5 phòng
window.CAUNOI = [['大家好！', 'Dàjiā hǎo!', 'Chào mọi người!'], ['你好！', 'Nǐ hǎo!', 'Xin chào!'], ['我来帮你。', 'Wǒ lái bāng nǐ.', 'Để tôi giúp bạn.'], ['谢谢你！', 'Xièxie nǐ!', 'Cảm ơn bạn!'], ['不客气！', 'Bú kèqi!', 'Không có gì!'], ['太好了！', 'Tài hǎo le!', 'Tốt quá!'], ['加油！', 'Jiāyóu!', 'Cố lên!'], ['快一点儿！', 'Kuài yìdiǎnr!', 'Nhanh một chút!'], ['对不起！', 'Duìbuqǐ!', 'Xin lỗi!'], ['没关系！', 'Méi guānxi!', 'Không sao!'], ['我喜欢这儿。', 'Wǒ xǐhuan zhèr.', 'Tôi thích ở đây.'], ['再见！', 'Zàijiàn!', 'Tạm biệt!']];
// nối với Firebase Realtime Database, phong/{p}/nguoi/{uid} và phong/{p}/don/{số đơn}/{món}
window.netFirebase = async luu => {
  const db = await luu.db(), u = luu.user.uid, TS = firebase.database.ServerValue.TIMESTAMP; let lech = 0, r = null, me = null, ket = null, nghe = [], tim = 0;
  const on = (ref, ev, f, loi) => { ref.on(ev, f, loi); nghe.push(() => ref.off(ev, f)) };
  return {
    uid: u, now: () => Date.now() + lech,
    async vao(p, data, cb) {
      r = db.ref('phong/' + p); me = r.child('nguoi/' + u); const off = await db.ref('.info/serverTimeOffset').once('value'); lech = off.val() || 0;
      await me.onDisconnect().remove(); await me.set({ ...data, l: TS });
      on(r.child('nguoi'), 'value', s => cb.nguoi(s.val() || {}), cb.loi); on(r.child('don').orderByKey().startAt(String(cb.tu())), 'value', s => cb.don(s.val() || {}), cb.loi);
      on(db.ref('.info/connected'), 'value', s => { const c = !!s.val(); if (ket === false && c) { me.onDisconnect().remove(); me.set({ ...data, l: TS }).catch(cb.loi) } ket = c; cb.mang(c) }); tim = setInterval(() => me && me.child('l').set(TS).catch(() => {}), 60000); this.data = data;
    },
    sua(o) { if (!me) return; Object.assign(this.data, o); const g = { ...o, l: TS }; if (g.n) g.n = { ...g.n, l: TS }; me.update(g).catch(() => {}) },
    lay: (n, i) => r.child(`don/${n}/${i}`).transaction(v => v ? undefined : { u, l: TS }, undefined, false).then(x => x.committed && x.snapshot.val().u === u).catch(() => false),
    dem: async p => Object.values((await db.ref(`phong/${p}/nguoi`).get()).val() || {}),
    don(n) { r.child('don').orderByKey().endAt(String(n)).limitToFirst(40).get().then(s => { const g = {}; s.forEach(d => d.forEach(m => { g[d.key + '/' + m.key] = null })); if (Object.keys(g).length) r.child('don').update(g).catch(() => {}) }).catch(() => {}) },
    ra() { clearInterval(tim); nghe.forEach(f => f()); nghe = []; if (me) { me.onDisconnect().cancel(); me.remove().catch(() => {}) } me = null; ket = null }
  };
};
window.makeChung = X => {
  const { $, $$, vw, V, sv, A, Z, SPK, pic, dlg, undlg, giai, toast, fx, txt, speak, bind, LOOK, ALL, OUT } = X, Q = LUAT_CHUNG, KEO = [0, 1, 2, 3, 4, 5].flatMap(c => LO[c].items);
  let net = null, tick = 0, ng = {}, don = {}, me = null, cur = null, khoa = 0, thuong = {}, xong = {}, vaoLuc = 0, an = 0, phong = '', mangOk = true, dang = 0;
  const rand = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }, tron = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
  const vong = n => Math.floor(n / Q.VONG), ke = v => { const r = rand(v * 31 + 7), a = tron(KEO.slice(0, 16), r).slice(0, 6), b = tron(KEO.slice(16), r).slice(0, 6); return tron(a.concat(b), r) }, soDon = () => Math.floor(net.now() / Q.D);
  function donHang(n) {
    const r = rand(n * 131 + 11), k = tron(ke(vong(n)), r).slice(0, 2 + Math.floor(r() * 2)), m = k.map(x => { const c = 1 + Math.floor(r() * (x[5] < 60 ? 3 : 2)), q = qty(c, x[3], x[4]); return { x, c, z: q[0] + x[0], y: q[1] + ' ' + x[1], v: c + ' ' + X.mv1(x) + x[2] } }), noi = (f, a, b) => m.map(q => q[f]).slice(0, -1).join(a) + b + m[m.length - 1][f];
    const [az, ay, av] = [['我要', 'Wǒ yào', 'Tôi muốn'], ['我想买', 'Wǒ xiǎng mǎi', 'Tôi muốn mua'], ['请给我', 'Qǐng gěi wǒ', 'Cho tôi']][Math.floor(r() * 3)];
    return { n, m, L: LOOK[Math.floor(r() * LOOK.length)], o: { zh: az + noi('z', '、', '和') + '。', py: ay + ' ' + noi('y', ', ', ' hé ') + '.', vi: av + ' ' + noi('v', ', ', ' và ') + '.' } };
  }
  // ai đã lấy món i của đơn n; bỏ qua lượt ghi không nằm trong giờ của đơn đó
  const ai = (n, i) => { const d = don[n] && don[n][i]; return d && typeof d.u === 'string' && d.l >= n * Q.D - 4000 && d.l < (n + 1) * Q.D + 4000 ? d.u : null }, du = d => d.m.every((_, i) => ai(d.n, i));
  const ten = () => { const h = (sv.tzh || '').match(/[\u4e00-\u9fff]/g); return '小' + (h ? h[h.length - 1] : '友') }, maDang = () => { const m = X.ME(); return OUT.map(([k, , a]) => Math.max(0, a.findIndex(o => X.oOn(m, k, Array.isArray(o) ? o[0] : o)))).join('') };
  const giaiDang = s => { const m = { apron: 1 }; s = String(s || ''); OUT.forEach(([k, , a], i) => { const o = a[+s[i]] ?? a[0]; m[k] = Array.isArray(o) ? o[0] : o }); return m }, sach = d => ({ t: /^[\u4e00-\u9fff]{1,4}$/.test(d.t) ? d.t : '小友', d: /^\d{1,12}$/.test(d.d) ? d.d : '0', g: d.g === 'm' ? 'm' : 'f', x: Math.min(1, Math.max(0, +d.x || 0)), y: Math.min(1, Math.max(0, +d.y || 0)), n: d.n && CAUNOI[d.n.c] ? { c: d.n.c, l: +d.n.l || 0 } : null, l: +d.l || 0 });
  const px = x => 60 + x * (X.sw - 120), py = y => 6 + (1 - y) * Math.min(70, X.sh * .16);

  /* ---- cửa vào ---- */
  function moi() {
    const L = A.luu(), xa = () => dlg('大家商店', 'Cửa hàng chung', '<p>Cửa hàng chung cần đăng nhập và có mạng, nên chỉ mở trong app.</p><p><b>iamboo98.github.io/Gameai</b></p><button class="btn g w" data-b="ok">Được</button>', { back: () => { undlg(); fx.tap() }, ok: () => { undlg(); fx.tap() } });
    if (!window.CHUNG_NET && !(L && L.on)) return xa();
    if (!window.CHUNG_NET && !L.user) return dlg('大家商店', 'Cửa hàng chung', '<p>Vào đây để gặp những người đang chơi và cùng phục vụ khách. Bạn cần đăng nhập Google trước.</p><p class="hn">Người khác không thấy tên thật hay email của bạn.</p><div class="ac"><button class="btn" data-b="n">Để sau</button><button class="btn g" data-b="y">Đăng nhập</button></div>', { back: () => { undlg(); fx.tap() }, n: () => { undlg(); fx.tap() }, y: () => { undlg(); L.open() } });
    dlg('大家商店', 'Cửa hàng chung', `<div class="tq"><span class="av">${veNguoi(X.ME(), 'happy')}</span><div class="say"><p>Mọi người trong phòng sẽ thấy nhân vật này và tên <b class="zh">${ten()}</b>. Họ không thấy tên thật hay email của bạn.</p></div></div><ul class="lc"><li>Khách gọi 2 đến 3 món. Nghe rồi chạm đúng món trên kệ để lấy.</li><li>Mỗi người lấy một món cho nhanh, đủ món trước khi hết giờ là xong đơn.</li><li>Cả phòng xong ${Q.DICH} đơn trong một vòng thì ai góp từ 3 món được thưởng 50 元.</li></ul><div class="ac"><button class="btn" data-b="n">Để sau</button><button class="btn g" data-b="y">Vào phòng</button></div>`, { back: () => { undlg(); fx.tap() }, n: () => { undlg(); fx.tap() }, y: vao }, 'mid');
  }
  const loi = e => { console.warn('chung', e); if (!net && !dang) return; dang = 0; thoat(); if (X.v === 'chung') X.home('chung'); dlg('大家商店', 'Cửa hàng chung', '<p>Chưa vào được phòng. Hãy kiểm tra mạng rồi thử lại sau.</p><button class="btn g w" data-b="ok">Được</button>', { back: () => { undlg(); fx.tap() }, ok: () => { undlg(); fx.tap() } }) };
  async function vao() {
    if (dang) return; dang = 1; fx.tap(); dlg('大家商店', 'Cửa hàng chung', '<p>Đang vào phòng…</p>', {}); const hen = setTimeout(() => loi('qua lau'), 15000);
    try {
      const N = await (window.CHUNG_NET || netFirebase)(A.luu()); if (!dang) return; const moc = N.now() - 150000; let p = ''; for (let i = 1; i <= Q.PHONG && !p; i++) if ((await N.dem('p' + i)).filter(d => d.l > moc).length < Q.MAX) p = 'p' + i;
      if (!dang) return; if (!p) { dang = 0; clearTimeout(hen); return dlg('客满了', 'Hết chỗ', '<p>Các phòng đang kín người. Lát nữa bạn quay lại nhé.</p><button class="btn g w" data-b="ok">Được</button>', { ok: () => { undlg(); fx.tap() } }) }
      net = N; phong = p; ng = {}; don = {}; thuong = {}; xong = {}; cur = null; khoa = 0; mangOk = true; me = { t: ten(), d: maDang(), g: sv.hero === 'm' ? 'm' : 'f', x: Math.round((.25 + Math.random() * .5) * 100) / 100, y: Math.round(Math.random() * 100) / 100 }; vaoLuc = N.now();
      await N.vao(p, { ...me }, { nguoi, don: d => { don = d || {}; capDon() }, loi, mang: c => { mangOk = c; const e = $('.mg'); if (e) e.hidden = c }, tu: () => vong(soDon()) * Q.VONG }); clearTimeout(hen); if (!dang) { N.ra(); return } dang = 0; canh(); N.don((vong(soDon()) - 1) * Q.VONG - 1);
    } catch (e) { clearTimeout(hen); loi(e) }
  }
  function thoat() { clearInterval(tick); if (net) try { net.ra() } catch (e) {} net = null; ng = {}; cur = null }

  /* ---- trong phòng ---- */
  function canh() {
    X.set('chung'); vw.innerHTML = `<div class="wl"></div><div class="fl"></div><div class="shs cs0"></div><div class="dhg"></div><div class="mg" hidden>Mất mạng, đang nối lại…</div><div class="san"></div><button class="btn y noi0" data-b="noi">${Z('说')} Nói</button><button class="btn moi0" data-b="ru">Mời bạn</button>`;
    bind(vw, { noi: noi0, ru }); $('.fl').onclick = $('.san').onclick = e => { if (e.target.closest('.ch')) return; const r = $('.fl').getBoundingClientRect(), k = X.k, a = X.rot ? (e.clientY - r.top) / k : (e.clientX - r.left) / k, b = X.rot ? (r.right - e.clientX) / k : (e.clientY - r.top) / k; di((a - 60) / (X.sw - 120), b / $('.fl').offsetHeight) };
    nguoi(ngc); clearInterval(tick); tick = setInterval(nhip, 250); nhip(); X.speak('大家好！', sv.hero, .9);
    if (Object.keys(ng).length < 2) toast('Phòng đang chỉ có bạn. Bạn vẫn bán được, hoặc bấm “Mời bạn” để rủ thêm người.');
  }
  let ngc = {};
  function nguoi(all) {
    ngc = all; if (!net || X.v !== 'chung') return; const moc = net.now() - 150000, co = {};
    Object.keys(all).slice(0, 12).forEach(u => { const d = sach(all[u] || {}), toi = u === net.uid; if (!toi && d.l && d.l < moc) return; co[u] = 1; if (toi) Object.assign(d, me); let c = ng[u];
      if (!c) { c = ng[u] = { el: document.createElement('button'), d: { x: d.x, y: d.y } }; c.el.className = 'ch' + (toi ? ' me' : ''); c.el.style.left = px(d.x) + 'px'; $('.san').append(c.el); c.el.onclick = () => cham(u); if (vaoLuc && !toi && net.now() - vaoLuc > 3000) toast(`${Z(d.t)} vừa vào phòng.`, 1) }
      if (c.md !== d.d + d.t) { c.md = d.d + d.t; c.el.innerHTML = `${veNguoi(giaiDang(d.d), 'ok')}<span class="nm${toi ? ' rg' : ''}">${toi ? 'Bạn' : Z(d.t)}</span>`; c.el.setAttribute('aria-label', toi ? 'Bạn' : d.t + ', chạm để chào') }
      if (c.d.x !== d.x || !c.dat) { const o = c.dat ? px(c.d.x) : px(d.x), x = px(d.x), ms = Math.min(2200, 250 + Math.abs(x - o) * 3.2); if (c.dat) { c.el.classList.toggle('lt', x < o); V.go(c.el, x, ms); V.walk(c.el, ms); clearTimeout(c.q); c.q = setTimeout(() => c.el.classList.remove('lt'), ms) } c.dat = 1 }
      c.el.style.bottom = py(d.y) + 'px'; c.el.style.zIndex = 4 + Math.round(d.y * 5); c.d = d; if (d.n && d.n.l !== c.nl) { const cu = c.nl === undefined && net.now() - d.n.l > 6000; c.nl = d.n.l; if (!cu && !toi) bong(c, d.n.c) } else if (!d.n && c.nl === undefined) c.nl = 0 });
    Object.keys(ng).forEach(u => { if (!co[u]) { ng[u].el.remove(); delete ng[u] } }); X.top(); capDon();
  }
  function bong(c, i) { const q = CAUNOI[i]; c.el.querySelector('.bub')?.remove(); const b = document.createElement('span'); b.className = 'bub tx'; b.innerHTML = `<span class="zh">${q[0]}</span><small class="py">${q[1]}</small>`; c.el.append(b); c.cau = i; V.act(c.el, 'talk', 900); setTimeout(() => b.remove(), 5000); fx.tap() }
  function di(x, y) { if (!net) return; x = Math.round(Math.min(1, Math.max(0, x)) * 100) / 100; y = Math.round(Math.min(1, Math.max(0, y == null ? me.y : y)) * 100) / 100; const t = performance.now(); if (t - an < 250) return; an = t; me.x = x; me.y = y; nguoi({ ...ngc, [net.uid]: { ...(ngc[net.uid] || {}), ...me, l: net.now() } }); net.sua({ x, y }) }
  function cham(u) { const c = ng[u]; if (!c) return; if (u === net.uid) { V.act(c.el, 'jump'); return fx.tap() } V.act(c.el, 'jump'); V.hearts(c.el, 3); if (c.cau != null) { const q = CAUNOI[c.cau]; X.speak(q[0], c.d.g, .85); return toast(`${Z(c.d.t)}: ${Z(q[0])} ${q[1]} ${q[2]}`, 1) } gui(1); toast(`Bạn chào ${Z(c.d.t)}.`, 1) }
  let nl = 0; function gui(i) { const t = Date.now(); if (!net || t - nl < 1500) return; nl = t; bong(ng[net.uid], i); X.speak(CAUNOI[i][0], sv.hero, .9); net.sua({ n: { c: i } }) }
  function noi0() { fx.tap(); dlg('说话', 'Nói với mọi người', `<div class="op c3 rs">${CAUNOI.map((q, i) => `<button class="opt" data-b="c" data-i="${i}">${Z(q[0])}<span class="py">${q[1]}</span><small>${q[2]}</small></button>`).join('')}</div>`, { back: () => { undlg(); fx.tap() }, c: i => { undlg(); gui(i) } }, 'big') }
  async function ru() { fx.tap(); const url = 'https://iamboo98.github.io/Gameai/', text = 'Vào Cửa hàng chung trong game Ông chủ phố Hán ngữ chơi cùng mình nhé!'; try { if (navigator.share && matchMedia('(pointer:coarse)').matches) return await navigator.share({ text, url }); await navigator.clipboard.writeText(text + ' ' + url); toast('Đã chép lời mời, bạn dán gửi cho bạn bè nhé.', 1) } catch (e) { if (e.name !== 'AbortError') toast('Gửi bạn bè địa chỉ này nhé: iamboo98.github.io/Gameai') } }

  /* ---- đơn hàng chung ---- */
  function nhip() {
    if (!net || X.v !== 'chung') return; if (document.hidden) { if (!nhip.h) nhip.h = Date.now(); else if (Date.now() - nhip.h > 60000) { nhip.h = 0; X.home('chung'); toast('Bạn rời phòng vì đã chuyển sang việc khác một lúc.') } return } nhip.h = 0;
    const n = soDon(); if (!cur || cur.n !== n) { const cu = cur; if (cu && !du(cu) && cu.thay) toast('Hết giờ, khách đi mất rồi. Đơn sau mình nhanh hơn nhé!'); const v = vong(n); if (!cu || vong(cu.n) !== v) keHang(v); cur = donHang(n); cur.thay = Q.D - net.now() % Q.D > 6000; veDon(); if (cur.thay && !$('.mds .md')) X.speak(cur.o.zh, cur.L[2], [.7, .85, 1][sv.lv == null ? 1 : sv.lv]) }
    const e = $('.dhg .br i'), c = Q.D - net.now() % Q.D; if (e) e.style.width = c / Q.D * 100 + '%';
  }
  function keHang(v) { const k = ke(v), o = x => `<button class="g" data-n="2" data-g="${ALL.indexOf(x)}" aria-label="${x[2]}"><span class="tw">${pic(x[0])}${pic(x[0])}</span><span class="lb zh">${x[0]}</span></button>`; $('.cs0').innerHTML = [0, 6].map((i, q) => `<div class="sf${q ? ' n' : ''}"><h4>${Z(q ? '二号' : '一号')} Kệ số ${q + 1}</h4><div>${k.slice(i, i + 6).map(o).join('')}</div></div>`).join(''); $$('.cs0 .g').forEach(b => b.onclick = () => lay(+b.dataset.g, b)) }
  function veDon() {
    const d = cur, py = !(sv.lv > 1), x = du(d); $('.dhg').innerHTML = `<span class="av">${veNguoi(d.L[3], x ? 'happy' : 'ok')}</span><div class="dt"><b class="who">${Z(d.L[0])}</b><div class="zh">${d.o.zh}</div>${py ? `<div class="py">${d.o.py}</div>` : ''}${d.vi ? `<div class="vi">${d.o.vi}</div>` : ''}</div><div class="oc">${d.m.map((q, i) => { const u = ai(d.n, i), t = u && (u === net.uid ? 'Bạn' : ng[u] ? ng[u].d.t : 'Bạn cùng phòng'); return `<span class="${u ? 'k' : ''}">${u ? `${pic(q.x[0])}<small>${/^小/.test(t) ? Z(t) : t}</small>` : '<b>?</b><small>chưa ai lấy</small>'}</span>` }).join('')}</div><div class="br"><i></i></div><div class="ac"><button class="btn" data-b="nghe">${SPK}</button><button class="btn" data-b="vi">Xem nghĩa</button><button class="btn" data-b="ct">Cấu trúc</button></div>`;
    $('.dhg').classList.toggle('xg', x); bind($('.dhg'), { nghe: () => X.speak(d.o.zh, d.L[2], .7), vi: () => { d.vi = 1; veDon() }, ct: () => giai(d.o) });
  }
  const demVong = () => { const v = vong(soDon()) * Q.VONG; let a = 0, b = 0; for (let n = v; n <= soDon(); n++) if (don[n]) { const d = donHang(n); if (du(d)) a++; d.m.forEach((_, i) => { if (ai(n, i) === net.uid) b++ }) } return [a, b] };
  function capDon() {
    if (!net || !cur || X.v !== 'chung') return; veDon(); const [a, b] = demVong(), v = vong(soDon()); X.top();
    if (du(cur) && !xong[cur.n]) { xong[cur.n] = 1; const gop = cur.m.some((_, i) => ai(cur.n, i) === net.uid); fx.win(); V.confetti(40); if (gop) { sv.money += 10; X.xp(5); X.track('serve'); X.save(); X.top(); V.coins($('.dhg'), $('#pm'), 5) } toast(gop ? 'Xong đơn! Cả nhóm giỏi quá, bạn được +10 元.' : 'Cả nhóm vừa xong một đơn!', 1); X.speak('谢谢大家！', cur.L[2], .9) }
    if (a >= Q.DICH && b >= 3 && !(sv.chung && sv.chung.v === v)) { sv.chung = { v }; sv.money += 50; X.xp(20); X.save(); X.top(); V.confetti(140); V.praise('太好了！', 'Tài hǎo le!', `Cả phòng xong ${Q.DICH} đơn, thưởng 50 元`) }
  }
  async function lay(g, b) {
    const t = Date.now(), x = ALL[g], d = cur; if (!net || !d || t < khoa) return; V.pop(b.querySelector('.tw')); const i = d.m.findIndex(q => q.x === x); di((X.gx(b) - 60) / (X.sw - 120), 0);
    if (i < 0) { khoa = t + 1500; X.learn(x[0], 0); fx.no(); V.shake(b); return toast(`Đây là ${Z(x[0])} ${x[1]}, ${x[2]}. Khách không gọi món này.`) } if (ai(d.n, i)) { fx.tap(); return toast(`${Z(x[0])} có người lấy rồi, bạn lấy món khác nhé.`) }
    khoa = t + 700; const ok = await net.lay(d.n, i); if (!net || X.v !== 'chung') return; if (!ok) return toast(mangOk ? 'Có người vừa nhanh tay hơn rồi.' : 'Đang mất mạng, chờ một chút nhé.'); X.learn(x[0], 1); X.track('listen'); sv.money += 5; X.save(); X.top(); fx.ok(); X.speak(x[0], sv.hero, .9); V.fly(pic(x[0]), b, $('.dhg .av'), { up: 30, ms: 450 });
  }
  return { moi, thoat, fit: () => { Object.values(ng).forEach(c => { c.el.style.left = px(c.d.x) + 'px'; c.el.style.bottom = py(c.d.y) + 'px' }) }, get so() { return Object.keys(ng).length }, get doi() { return net && cur ? demVong()[0] : 0 }, get net() { return net }, get cur() { return cur }, ai, di, gui, donHang, giaiDang };
};
