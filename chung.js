// Cửa hàng chung: nhiều người đang online vào cùng một phòng, thấy nhau và cùng phục vụ khách.
// Khách và đơn hàng được tính từ giờ máy chủ nên máy nào cũng thấy giống nhau, chỉ gửi đi: chỗ đứng, câu nói (số thứ tự) và ai đã lấy món nào.
// Mọi thứ nhận từ người khác đều là số hoặc chữ đã kiểm tra, không đưa thẳng vào trang.
// Mỗi vòng 3 phút là một trò: 6 giây đọc luật, 150 giây chơi, 24 giây xem kết quả và chọn trò sau.
window.LUAT_CHUNG = { E: 1798200000000, V: 180000, MO: 6000, CHOI: 150000, O: 45, G: 60000000, MAX: 8, PHONG: 5 }; // O: số ô ghi của một vòng, G: số thứ tự ô đầu tiên
window.CAUGHEP = `我 想 喝 一 杯 茶|Wǒ xiǎng hē yì bēi chá.|Tôi muốn uống một cốc trà.
我 要 买 两 斤 苹果|Wǒ yào mǎi liǎng jīn píngguǒ.|Tôi muốn mua hai cân táo.
这 件 衣服 多少 钱|Zhè jiàn yīfu duōshao qián?|Cái áo này bao nhiêu tiền?
你 叫 什么 名字|Nǐ jiào shénme míngzi?|Bạn tên là gì?
我 是 越南 人|Wǒ shì Yuènán rén.|Tôi là người Việt Nam.
他 是 我 的 老师|Tā shì wǒ de lǎoshī.|Thầy ấy là giáo viên của tôi.
我 家 有 四 口 人|Wǒ jiā yǒu sì kǒu rén.|Nhà tôi có bốn người.
今天 天气 很 好|Jīntiān tiānqì hěn hǎo.|Hôm nay thời tiết rất đẹp.
我 不 会 说 汉语|Wǒ bú huì shuō Hànyǔ.|Tôi không biết nói tiếng Trung.
你 想 吃 什么 水果|Nǐ xiǎng chī shénme shuǐguǒ?|Bạn muốn ăn hoa quả gì?
小猫 在 椅子 下面|Xiǎomāo zài yǐzi xiàmiàn.|Mèo con ở dưới ghế.
我 明天 去 北京|Wǒ míngtiān qù Běijīng.|Ngày mai tôi đi Bắc Kinh.
现在 几 点 了|Xiànzài jǐ diǎn le?|Bây giờ mấy giờ rồi?
我 每天 七 点 起床|Wǒ měitiān qī diǎn qǐchuáng.|Hằng ngày tôi dậy lúc bảy giờ.
请 给 我 一 杯 水|Qǐng gěi wǒ yì bēi shuǐ.|Cho tôi một cốc nước.
这 个 西瓜 太 大 了|Zhè ge xīguā tài dà le.|Quả dưa hấu này to quá.
苹果 比 香蕉 便宜|Píngguǒ bǐ xiāngjiāo piányi.|Táo rẻ hơn chuối.
他 在 学校 学习 汉语|Tā zài xuéxiào xuéxí Hànyǔ.|Cậu ấy học tiếng Trung ở trường.
我 坐 出租车 去 医院|Wǒ zuò chūzūchē qù yīyuàn.|Tôi đi taxi đến bệnh viện.
妈妈 在 家 做 饭|Māma zài jiā zuò fàn.|Mẹ nấu cơm ở nhà.
你 的 生日 是 几 月 几 号|Nǐ de shēngrì shì jǐ yuè jǐ hào?|Sinh nhật bạn là ngày mấy tháng mấy?
我 昨天 买 了 一 本 书|Wǒ zuótiān mǎi le yì běn shū.|Hôm qua tôi đã mua một quyển sách.
请 你 再 说 一 遍|Qǐng nǐ zài shuō yí biàn.|Bạn nói lại một lần nữa nhé.
爸爸 喜欢 喝 咖啡|Bàba xǐhuan hē kāfēi.|Bố thích uống cà phê.
我们 一起 去 看 电影 吧|Wǒmen yìqǐ qù kàn diànyǐng ba.|Chúng mình cùng đi xem phim nhé.
外面 正在 下 雨|Wàimiàn zhèngzài xià yǔ.|Bên ngoài đang mưa.
你 为什么 学习 汉语|Nǐ wèishénme xuéxí Hànyǔ?|Vì sao bạn học tiếng Trung?
这 家 商店 的 东西 很 便宜|Zhè jiā shāngdiàn de dōngxi hěn piányi.|Đồ ở cửa hàng này rất rẻ.`.split('\n').map(l => { const [z, p, v] = l.split('|'); return { w: z.split(' '), zh: z.replace(/ /g, '') + (/\?$/.test(p) ? '？' : '。'), py: p, vi: v } });
window.CAUNOI = [['大家好！', 'Dàjiā hǎo!', 'Chào mọi người!'], ['你好！', 'Nǐ hǎo!', 'Xin chào!'], ['我来帮你。', 'Wǒ lái bāng nǐ.', 'Để tôi giúp bạn.'], ['谢谢你！', 'Xièxie nǐ!', 'Cảm ơn bạn!'], ['不客气！', 'Bú kèqi!', 'Không có gì!'], ['太好了！', 'Tài hǎo le!', 'Tốt quá!'], ['加油！', 'Jiāyóu!', 'Cố lên!'], ['快一点儿！', 'Kuài yìdiǎnr!', 'Nhanh một chút!'], ['对不起！', 'Duìbuqǐ!', 'Xin lỗi!'], ['没关系！', 'Méi guānxi!', 'Không sao!'], ['我喜欢这儿。', 'Wǒ xǐhuan zhèr.', 'Tôi thích ở đây.'], ['再见！', 'Zàijiàn!', 'Tạm biệt!']];
// nối với Firebase Realtime Database, phong/{p}/nguoi/{uid} và phong/{p}/don/{số đơn}/{món}
window.netFirebase = async luu => {
  const db = await luu.db(), u = luu.user.uid, TS = firebase.database.ServerValue.TIMESTAMP; let lech = 0, r = null, me = null, ket = null, nghe = [], tim = 0, bo = null;
  const on = (ref, ev, f, loi) => { ref.on(ev, f, loi); nghe.push(() => ref.off(ev, f)) };
  return {
    uid: u, now: () => Date.now() + lech,
    async vao(p, data, cb) {
      r = db.ref('phong/' + p); me = r.child('nguoi/' + u); const off = await db.ref('.info/serverTimeOffset').once('value'); lech = off.val() || 0;
      await me.onDisconnect().remove(); await me.set({ ...data, l: TS });
      on(r.child('nguoi'), 'value', s => cb.nguoi(s.val() || {}), cb.loi); this.cb = cb; this.vong(cb.tu());
      on(db.ref('.info/connected'), 'value', s => { const c = !!s.val(); if (ket === false && c) { me.onDisconnect().remove(); me.set({ ...data, l: TS }).catch(cb.loi) } ket = c; cb.mang(c) }); tim = setInterval(() => me && me.child('l').set(TS).catch(() => {}), 60000); this.data = data;
    },
    // chỉ nghe các ô của vòng đang chơi, sang vòng mới thì đổi đoạn nghe
    vong([a, b]) { if (!r) return; if (bo) bo(); const q = r.child('don').orderByKey().startAt(String(a)).endAt(String(b)), f = s => this.cb.don(s.val() || {}); q.on('value', f, this.cb.loi); bo = () => q.off('value', f) },
    sua(o) { if (!me) return; Object.assign(this.data, o); const g = { ...o, l: TS }; if (g.n) g.n = { ...g.n, l: TS }; me.update(g).catch(() => {}) },
    lay: (n, i) => r.child(`don/${n}/${i}`).transaction(v => v ? undefined : { u, l: TS }, undefined, false).then(x => x.committed && x.snapshot.val().u === u).catch(() => false),
    dem: async p => Object.values((await db.ref(`phong/${p}/nguoi`).get()).val() || {}),
    don(n) { r.child('don').orderByKey().endAt(String(n)).limitToFirst(90).get().then(s => { const g = {}; s.forEach(d => d.forEach(m => { g[d.key + '/' + m.key] = null })); if (Object.keys(g).length) r.child('don').update(g).catch(() => {}) }).catch(() => {}) },
    ra() { clearInterval(tim); nghe.forEach(f => f()); nghe = []; if (bo) bo(); bo = null; if (me) { me.onDisconnect().cancel(); me.remove().catch(() => {}) } me = null; ket = null }
  };
};
window.makeChung = X => {
  const { $, $$, vw, V, sv, A, Z, SPK, pic, dlg, undlg, giai, toast, fx, txt, speak, bind, LOOK, ALL, OUT } = X, Q = LUAT_CHUNG, KEO = [0, 1, 2, 3, 4, 5].flatMap(c => LO[c].items);
  let net = null, tick = 0, ng = {}, don = {}, me = null, cur = null, khoa = 0, xong = {}, S = {}, chay = {}, cuoi = '', vaoLuc = 0, an = 0, phong = '', mangOk = true, dang = 0;
  const rand = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }, tron = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
  const V1 = r => Q.E + r * Q.V, soVong = () => Math.floor((net.now() - Q.E) / Q.V), K = r => Q.G + r * Q.O, doan = r => [K(r) - 1, K(r) + Q.O - 1], ke = v => { const r = rand(v * 31 + 7), a = tron(KEO.slice(0, 16), r).slice(0, 6), b = tron(KEO.slice(16), r).slice(0, 6); return tron(a.concat(b), r) };
  // ai đã ghi ô k, chỗ i; bỏ qua lượt ghi nằm ngoài khoảng giờ [a, b]
  const ai = (k, i, a, b) => { const d = don[k] && don[k][i]; return d && typeof d.u === 'string' && d.l >= a - 3000 && d.l < b + 3000 ? d.u : null };
  // ô thứ o của lượt e trong vòng đang chơi
  const cua = (e, o, i) => { const a = V1(cur.r) + Q.MO + e * cur.g.D; return ai(K(cur.r) + o, i, a, a + cur.g.D) };
  const ten = () => { const h = (sv.tzh || '').match(/[\u4e00-\u9fff]/g); return '小' + (h ? h[h.length - 1] : '友') }, maDang = () => { const m = X.ME(); return OUT.map(([k, , a]) => Math.max(0, a.findIndex(o => X.oOn(m, k, Array.isArray(o) ? o[0] : o)))).join('') };
  const giaiDang = s => { const m = { apron: 1 }; s = String(s || ''); OUT.forEach(([k, , a], i) => { const o = a[+s[i]] ?? a[0]; m[k] = Array.isArray(o) ? o[0] : o }); return m }, sach = d => ({ t: /^[\u4e00-\u9fff]{1,4}$/.test(d.t) ? d.t : '小友', d: /^\d{1,12}$/.test(d.d) ? d.d : '0', g: d.g === 'm' ? 'm' : 'f', x: Math.min(1, Math.max(0, +d.x || 0)), y: Math.min(1, Math.max(0, +d.y || 0)), n: d.n && CAUNOI[d.n.c] ? { c: d.n.c, l: +d.n.l || 0 } : null, l: +d.l || 0 });
  const px = x => 60 + x * (X.sw - 120), py = y => 4 + (1 - y) * Math.max(12, (($('.fl') || {}).offsetHeight || 130) - (X.sh > 600 ? 172 : 108));

  /* ---- cửa vào ---- */
  function moi() {
    const L = A.luu(), xa = () => dlg('大家商店', 'Cửa hàng chung', '<p>Cửa hàng chung cần đăng nhập và có mạng, nên chỉ mở trong app.</p><p><b>iamboo98.github.io/Gameai</b></p><button class="btn g w" data-b="ok">Được</button>', { back: () => { undlg(); fx.tap() }, ok: () => { undlg(); fx.tap() } });
    if (!window.CHUNG_NET && !(L && L.on)) return xa();
    if (!window.CHUNG_NET && !L.user) return dlg('大家商店', 'Cửa hàng chung', '<p>Vào đây để gặp những người đang chơi và cùng phục vụ khách. Bạn cần đăng nhập Google trước.</p><p class="hn">Người khác không thấy tên thật hay email của bạn.</p><div class="ac"><button class="btn" data-b="n">Để sau</button><button class="btn g" data-b="y">Đăng nhập</button></div>', { back: () => { undlg(); fx.tap() }, n: () => { undlg(); fx.tap() }, y: () => { undlg(); L.open() } });
    dlg('大家商店', 'Cửa hàng chung', `<div class="tq"><span class="av">${veNguoi(X.ME(), 'happy')}</span><div class="say"><p>Mọi người trong phòng sẽ thấy nhân vật này và tên <b class="zh">${ten()}</b>. Họ không thấy tên thật hay email của bạn.</p></div></div><ul class="lc"><li>Mỗi vòng 3 phút là một trò: ${G.map(g => g.vi.toLowerCase()).join(', ')}.</li><li>Hết vòng, ai bấm nhanh nhất được chọn trò tiếp theo cho cả phòng.</li><li>Trả lời đúng có tiền, đạt mục tiêu của trò thì được thưởng thêm.</li></ul><div class="ac"><button class="btn" data-b="n">Để sau</button><button class="btn g" data-b="y">Vào phòng</button></div>`, { back: () => { undlg(); fx.tap() }, n: () => { undlg(); fx.tap() }, y: vao }, 'mid');
  }
  const loi = e => { console.warn('chung', e); if (!net && !dang) return; dang = 0; thoat(); if (X.v === 'chung') X.home('chung'); dlg('大家商店', 'Cửa hàng chung', '<p>Chưa vào được phòng. Hãy kiểm tra mạng rồi thử lại sau.</p><button class="btn g w" data-b="ok">Được</button>', { back: () => { undlg(); fx.tap() }, ok: () => { undlg(); fx.tap() } }) };
  async function vao() {
    if (dang) return; dang = 1; fx.tap(); dlg('大家商店', 'Cửa hàng chung', '<p>Đang vào phòng…</p>', {}); const hen = setTimeout(() => loi('qua lau'), 15000);
    try {
      const N = await (window.CHUNG_NET || netFirebase)(A.luu()); if (!dang) return; const moc = N.now() - 150000; let p = ''; for (let i = 1; i <= Q.PHONG && !p; i++) if ((await N.dem('p' + i)).filter(d => d.l > moc).length < Q.MAX) p = 'p' + i;
      if (!dang) return; if (!p) { dang = 0; clearTimeout(hen); return dlg('客满了', 'Hết chỗ', '<p>Các phòng đang kín người. Lát nữa bạn quay lại nhé.</p><button class="btn g w" data-b="ok">Được</button>', { ok: () => { undlg(); fx.tap() } }) }
      net = N; phong = p; ng = {}; don = {}; xong = {}; chay = {}; S = {}; cuoi = ''; cur = null; khoa = 0; mangOk = true; me = { t: ten(), d: maDang(), g: sv.hero === 'm' ? 'm' : 'f', x: Math.round((.25 + Math.random() * .5) * 100) / 100, y: Math.round(Math.random() * 100) / 100 }; vaoLuc = N.now();
      await N.vao(p, { ...me }, { nguoi, don: d => { don = d || {}; ve() }, loi, mang: c => { mangOk = c; const e = $('.mg'); if (e) e.hidden = c }, tu: () => doan(soVong()) }); clearTimeout(hen); if (!dang) { N.ra(); return } dang = 0; canh(); N.don(K(soVong() - 1) - 1);
    } catch (e) { clearTimeout(hen); loi(e) }
  }
  function thoat() { clearInterval(tick); if (net) try { net.ra() } catch (e) {} net = null; ng = {}; cur = null }

  /* ---- trong phòng ---- */
  function canh() {
    X.set('chung'); vw.innerHTML = `<div class="wl"></div><div class="fl"></div><div class="o0" hidden><span>${Z('对')} Đúng</span><span>${Z('不对')} Sai</span></div><div class="shs cs0"></div><div class="dhg"></div><div class="bc"></div><div class="tg"><i></i></div><div class="mg" hidden>Mất mạng, đang nối lại…</div><div class="san"></div><button class="btn y noi0" data-b="noi">${Z('说')} Nói</button><button class="btn moi0" data-b="ru">Mời bạn</button>`;
    bind(vw, { noi: noi0, ru }); $('.fl').onclick = $('.san').onclick = $('.o0').onclick = e => { if (e.target.closest('.ch')) return; const r = $('.fl').getBoundingClientRect(), k = X.k, a = X.rot ? (e.clientY - r.top) / k : (e.clientX - r.left) / k, b = X.rot ? (r.right - e.clientX) / k : (e.clientY - r.top) / k; di((a - 60) / (X.sw - 120), b / $('.fl').offsetHeight) };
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
    Object.keys(ng).forEach(u => { if (!co[u]) { ng[u].el.remove(); delete ng[u] } }); X.top(); ve();
  }
  function bong(c, i) { const q = CAUNOI[i]; c.el.querySelector('.bub')?.remove(); const b = document.createElement('span'); b.className = 'bub tx'; b.innerHTML = `<span class="zh">${q[0]}</span><small class="py">${q[1]}</small>`; c.el.append(b); c.cau = i; V.act(c.el, 'talk', 900); setTimeout(() => b.remove(), 5000); fx.tap() }
  function di(x, y) { if (!net) return; x = Math.round(Math.min(1, Math.max(0, x)) * 100) / 100; y = Math.round(Math.min(1, Math.max(0, y == null ? me.y : y)) * 100) / 100; const t = performance.now(); if (t - an < 250) return; an = t; me.x = x; me.y = y; nguoi({ ...ngc, [net.uid]: { ...(ngc[net.uid] || {}), ...me, l: net.now() } }); net.sua({ x, y }) }
  function cham(u) { const c = ng[u]; if (!c) return; if (u === net.uid) { V.act(c.el, 'jump'); return fx.tap() } V.act(c.el, 'jump'); V.hearts(c.el, 3); if (c.cau != null) { const q = CAUNOI[c.cau]; X.speak(q[0], c.d.g, .85); return toast(`${Z(c.d.t)}: ${Z(q[0])} ${q[1]} ${q[2]}`, 1) } gui(1); toast(`Bạn chào ${Z(c.d.t)}.`, 1) }
  let nl = 0; function gui(i) { const t = Date.now(); if (!net || t - nl < 1500) return; nl = t; bong(ng[net.uid], i); X.speak(CAUNOI[i][0], sv.hero, .9); net.sua({ n: { c: i } }) }
  function noi0() { fx.tap(); dlg('说话', 'Nói với mọi người', `<div class="op c3 rs">${CAUNOI.map((q, i) => `<button class="opt" data-b="c" data-i="${i}">${Z(q[0])}<span class="py">${q[1]}</span><small>${q[2]}</small></button>`).join('')}</div>`, { back: () => { undlg(); fx.tap() }, c: i => { undlg(); gui(i) } }, 'big') }
  async function ru() { fx.tap(); const url = 'https://iamboo98.github.io/Gameai/', text = 'Vào Cửa hàng chung trong game Ông chủ phố Hán ngữ chơi cùng mình nhé!'; try { if (navigator.share && matchMedia('(pointer:coarse)').matches) return await navigator.share({ text, url }); await navigator.clipboard.writeText(text + ' ' + url); toast('Đã chép lời mời, bạn dán gửi cho bạn bè nhé.', 1) } catch (e) { if (e.name !== 'AbortError') toast('Gửi bạn bè địa chỉ này nhé: iamboo98.github.io/Gameai') } }

  /* ---- các trò chơi ---- */
  const ai1 = u => u === net.uid ? 'Bạn' : ng[u] ? Z(ng[u].d.t) : 'Bạn cùng phòng', chu = u => `<small class="ai${u === net.uid ? ' t' : ''}">${ai1(u)}</small>`, con = () => cur.g.D - (cur.t % cur.g.D), tien = n => { sv.money += n; X.save(); X.top() }, im = () => !$('.mds .md'), noi = (z, g, r) => im() && X.speak(z, g || 'f', r || [.7, .85, 1][sv.lv == null ? 1 : sv.lv]);
  const dem = f => { const m = {}; f((u, n = 1) => { if (u) m[u] = (m[u] || 0) + n }); return m };
  const lay = async (o, i) => { const c = cur, ok = await net.lay(K(c.r) + o, i); return ok && net && cur && cur.r === c.r && X.v === 'chung' };
  /* đơn hàng: 6 lượt, mỗi lượt ô e, chỗ i là món thứ i */
  const dh = {}; function donHang(r, e) {
    const id = r * 6 + e; if (dh[id]) return dh[id]; const q = rand(id * 131 + 11), k = tron(ke(r), q).slice(0, 2 + Math.floor(q() * 2)), m = k.map(x => { const c = 1 + Math.floor(q() * (x[5] < 60 ? 3 : 2)), z = qty(c, x[3], x[4]); return { x, c, z: z[0] + x[0], y: z[1] + ' ' + x[1], v: c + ' ' + X.mv1(x) + x[2] } }), n = (f, a, b) => m.map(q => q[f]).slice(0, -1).join(a) + b + m[m.length - 1][f];
    const [az, ay, av] = [['我要', 'Wǒ yào', 'Tôi muốn'], ['我想买', 'Wǒ xiǎng mǎi', 'Tôi muốn mua'], ['请给我', 'Qǐng gěi wǒ', 'Cho tôi']][Math.floor(q() * 3)];
    return dh[id] = { m, L: LOOK[Math.floor(q() * LOOK.length)], o: { zh: az + n('z', '、', '和') + '。', py: ay + ' ' + n('y', ', ', ' hé ') + '.', vi: av + ' ' + n('v', ', ', ' và ') + '.' } };
  }
  const BAN = { id: 'ban', zh: '一起卖货', py: 'yìqǐ mài huò', vi: 'Cùng bán hàng', ic: '苹果', D: 25000, N: 6, luat: 'Khách gọi 2 đến 3 món. Nghe rồi chạm đúng món trên kệ. Mỗi người lấy một món cho kịp 25 giây.', dich: 'Xong 3 đơn, bạn góp từ 2 món', don: 'món',
    diem: () => dem(f => { for (let e = 0; e < 6; e++) donHang(cur.r, e).m.forEach((_, i) => f(cua(e, e, i))) }), xong: () => { let a = 0; for (let e = 0; e < 6; e++) if (donHang(cur.r, e).m.every((_, i) => cua(e, e, i))) a++; return a }, dat: b => BAN.xong() >= 3 && b >= 2, nhan: () => BAN.xong() + '/6 đơn',
    mo(e) { const d = donHang(cur.r, e); if (con() > 5000) noi(d.o.zh, d.L[2]) }, het(e) { if (!donHang(cur.r, e).m.every((_, i) => cua(e, e, i))) toast('Hết giờ, khách đi mất rồi. Đơn sau mình nhanh hơn nhé!') },
    ve(e) {
      const d = donHang(cur.r, e), x = d.m.every((_, i) => cua(e, e, i)), py = !(sv.lv > 1); if ($('.cs0').dataset.r !== String(cur.r)) keHang();
      dat($('.dhg'), `<span class="av">${veNguoi(d.L[3], x ? 'happy' : 'ok')}</span><div class="dt"><b class="who">${Z(d.L[0])}</b><div class="zh">${d.o.zh}</div>${py ? `<div class="py">${d.o.py}</div>` : ''}${S.vi ? `<div class="vi">${d.o.vi}</div>` : ''}</div><div class="oc">${d.m.map((q, i) => { const u = cua(e, e, i); return `<span class="${u ? 'k' : ''}">${u ? pic(q.x[0]) + chu(u) : '<b>?</b><small>chưa ai lấy</small>'}</span>` }).join('')}</div><div class="ac"><button class="btn" data-b="nghe" aria-label="Nghe lại">${SPK}</button><button class="btn" data-b="vi">Xem nghĩa</button><button class="btn" data-b="ct">Cấu trúc</button></div>`, { nghe: () => X.speak(d.o.zh, d.L[2], .7), vi: () => { S.vi = 1; ve() }, ct: () => giai(d.o) });
      $('.dhg').classList.toggle('xg', x); const k = cur.r + '.' + e; if (x && !xong[k]) { xong[k] = 1; const gop = d.m.some((_, i) => cua(e, e, i) === net.uid); if (con() > 1500) { fx.win(); V.confetti(40); noi('谢谢大家！', d.L[2], .9) } if (gop) { X.xp(5); X.track('serve'); tien(10); V.coins($('.dhg'), $('#pm'), 5) } toast(gop ? 'Xong đơn! Cả nhóm giỏi quá, bạn được +10 元.' : 'Cả nhóm vừa xong một đơn!', 1) }
    } };
  function keHang() { const k = ke(cur.r), o = x => `<button class="g" data-n="2" data-g="${ALL.indexOf(x)}" aria-label="${x[2]}"><span class="tw">${pic(x[0])}${pic(x[0])}</span><span class="lb zh">${x[0]}</span></button>`; $('.cs0').dataset.r = cur.r; $('.cs0').innerHTML = [0, 6].map((i, q) => `<div class="sf${q ? ' n' : ''}"><h4>${Z(q ? '二号' : '一号')} Kệ số ${q + 1}</h4><div>${k.slice(i, i + 6).map(o).join('')}</div></div>`).join(''); $$('.cs0 .g').forEach(b => b.onclick = () => layMon(+b.dataset.g, b)) }
  async function layMon(g, b) {
    const t = Date.now(), x = ALL[g], e = cur && cur.e; if (!net || !cur || cur.g !== BAN || cur.ph !== 1 || t < khoa) return; const d = donHang(cur.r, e); V.pop(b.querySelector('.tw')); const i = d.m.findIndex(q => q.x === x); di((X.gx(b) - 60) / (X.sw - 120), 0);
    if (i < 0) { khoa = t + 1500; X.learn(x[0], 0); fx.no(); V.shake(b); return toast(`Đây là ${Z(x[0])} ${x[1]}, ${x[2]}. Khách không gọi món này.`) } if (cua(e, e, i)) { fx.tap(); return toast(`${Z(x[0])} có người lấy rồi, bạn lấy món khác nhé.`) }
    khoa = t + 700; if (!await lay(e, i)) return toast(mangOk ? 'Có người vừa nhanh tay hơn rồi.' : 'Đang mất mạng, chờ một chút nhé.'); X.learn(x[0], 1); X.track('listen'); tien(5); fx.ok(); X.speak(x[0], sv.hero, .9); V.fly(pic(x[0]), b, $('.dhg .av'), { up: 30, ms: 450 });
  }
  /* đố nhanh: 15 câu, ba người đúng đầu tiên lấy chỗ 0, 1, 2 */
  const cauDo = (r, e) => { const q = rand(r * 977 + e * 13 + 5), x = KEO[Math.floor(q() * KEO.length)], a = tron(tron(KEO.filter(k => k !== x && k[2] !== x[2]), q).slice(0, 3).concat([x]), q); return { x, a, k: e % 3 } };
  const DO = { id: 'do', zh: '抢答', py: 'qiǎngdá', vi: 'Đố nhanh', ic: '书', D: 10000, N: 15, luat: 'Nghe hoặc nhìn rồi chọn đáp án. Ba người đúng nhanh nhất được 3, 2, 1 điểm. Sai thì chờ câu sau.', dich: 'Từ 6 điểm trở lên, hạng 1 được 40 元, hạng 2 được 30 元, còn lại 20 元', don: 'điểm',
    diem: () => dem(f => { for (let e = 0; e < 15; e++) for (let i = 0; i < 3; i++) f(cua(e, e, i), 3 - i) }), nhan: () => (DO.diem()[net.uid] || 0) + ' điểm', dat: (b, h) => b >= 6 && [40, 30][h] || (b >= 6 ? 20 : 0),
    mo(e) { const c = cauDo(cur.r, e); if (!c.k && con() > 3000) noi(c.x[0]) },
    ve(e) {
      const c = cauDo(cur.r, e), lo = con() < 1700, ds = [0, 1, 2].map(i => cua(e, e, i)).filter(Boolean), hoi = [`<button class="btn g ngh" data-b="n" aria-label="Nghe lại">${SPK}</button><div>Nghe rồi chọn hình${sv.lv > 1 ? '' : ` <b class="py">${c.x[1]}</b>`}</div>`, `${pic(c.x[0])}<div>Món này tiếng Trung là gì?</div>`, `<b class="zh to">${c.x[0]}</b><div><b class="py">${c.x[1]}</b> nghĩa là gì?</div>`][c.k];
      dat($('.bc'), `<div class="hoi">${hoi}<span class="hg">${ds.map((u, i) => `<em>${i + 1}</em>${chu(u)}`).join('')}</span></div><div class="da">${c.a.map((x, i) => `<button class="opt${lo || S.ch != null ? x === c.x && (lo || S.ch === i) ? ' ok' : S.ch === i ? ' no' : '' : ''}" data-b="c" data-i="${i}">${c.k === 0 ? pic(x[0]) + (lo ? Z(x[0]) : '') : c.k === 1 ? `<b class="zh to">${x[0]}</b><span class="py">${x[1]}</span>` : `<b>${x[2]}</b>`}</button>`).join('')}</div>`, { n: () => X.speak(c.x[0], 'f', .75), c: i => DO.chon(e, i) });
    },
    async chon(e, i) { const c = cauDo(cur.r, e); if (S.ch != null || con() < 1700) return; const s = S; s.ch = i; ve(); if (c.a[i] !== c.x) { X.learn(c.x[0], 0); fx.no(); return toast(`Chưa đúng. ${Z(c.x[0])} ${c.x[1]} là ${c.x[2]}.`) } X.learn(c.x[0], 1); X.track('listen'); fx.ok(); if (c.k) noi(c.x[0]); for (let k = 0; k < 3; k++) if (!cua(e, e, k) && await lay(e, k)) { tien(6 - 2 * k); if (!k) V.praise('最快！', 'Zuì kuài!', 'Nhanh nhất'); return toast(`Đúng rồi, bạn đứng thứ ${k + 1}: +${3 - k} điểm, +${6 - 2 * k} 元.`, 1) } toast('Đúng rồi, nhưng đã có ba người nhanh hơn.', 1) } };
  /* ghép câu: 5 câu, từ thứ j nằm ở ô e*4 + j/3 */
  const cauGhep = (r, e) => { const q = rand(Math.floor((r + e * 0) * 389 + 3)), c = tron(CAUGHEP, q)[e], t = c.w.map((_, i) => i); let o = tron(t, q); if (o.every((x, i) => x === i)) o.reverse(); return { c, o } }, tu = (e, j) => cua(e, e * 4 + Math.floor(j / 3), j % 3);
  const GHEP = { id: 'ghep', zh: '拼句子', py: 'pīn jùzi', vi: 'Ghép câu', ic: '面包', D: 30000, N: 5, luat: 'Cả phòng ghép một câu, mỗi người đặt từ tiếp theo. Đặt xong thì nhường người khác 5 giây.', dich: 'Xong 3 câu, bạn đặt từ 3 từ', don: 'từ',
    du: e => { const w = cauGhep(cur.r, e).c.w; return w.every((_, j) => tu(e, j)) }, xong: () => [0, 1, 2, 3, 4].filter(GHEP.du).length, diem: () => dem(f => { for (let e = 0; e < 5; e++) cauGhep(cur.r, e).c.w.forEach((_, j) => f(tu(e, j))) }), nhan: () => GHEP.xong() + '/5 câu', dat: b => GHEP.xong() >= 3 && b >= 3, mo() {},
    het(e) { if (!GHEP.du(e)) toast(`Câu đúng: ${Z(cauGhep(cur.r, e).c.zh)}`) },
    ve(e) {
      const { c, o } = cauGhep(cur.r, e), n = c.w.findIndex((_, j) => !tu(e, j)), x = n < 0, k = x ? c.w.length : n, da = c.w.slice(0, k), du = c.w.slice(0, k).reduce((m, w) => { m[w] = (m[w] || 0) + 1; return m }, {});
      const bo = { ...du }; dat($('.bc'), `<div class="nghia">${c.vi}</div><div class="cau">${c.w.map((w, j) => j < k ? `<span class="k"><b class="zh">${w}</b>${chu(tu(e, j))}</span>` : `<span class="${j === k ? 'tt' : ''}">${j + 1}</span>`).join('')}</div>${x ? `<div class="ok0"><b class="py">${c.py}</b><button class="btn" data-b="n" aria-label="Nghe câu">${SPK}</button><button class="btn" data-b="ct">Cấu trúc</button></div>` : `<div class="tus">${o.map(i => { const w = c.w[i], h = bo[w] > 0; if (h) bo[w]--; return `<button class="opt${h ? ' an' : ''}" data-b="t" data-i="${i}"${h ? ' disabled' : ''}><b class="zh">${w}</b></button>` }).join('')}</div>`}`, { n: () => X.speak(c.zh, 'f', .75), ct: () => giai(c), t: (i, b) => GHEP.dat1(e, i, b) });
      const q = cur.r + '.' + e; if (x && !xong[q]) { xong[q] = 1; if (con() > 1500) { fx.win(); V.confetti(40); noi(c.zh) } if (c.w.some((_, j) => tu(e, j) === net.uid)) { X.xp(5); tien(6); toast('Xong câu! Bạn được +6 元.', 1) } }
    },
    async dat1(e, i, b) { const { c } = cauGhep(cur.r, e), n = c.w.findIndex((_, j) => !tu(e, j)), t = Date.now(); if (n < 0 || t < khoa) return; if (n && Object.keys(ng).length > 1 && tu(e, n - 1) === net.uid && net.now() - S.lc < 5000) { fx.tap(); return toast('Nhường bạn khác đặt từ này nhé. Sau 5 giây bạn đặt tiếp được.') } if (c.w[i] !== c.w[n]) { khoa = t + 1500; fx.no(); V.shake(b); return toast(n ? `Sau ${Z(c.w[n - 1])} chưa phải là ${Z(c.w[i])}.` : `Câu này không bắt đầu bằng ${Z(c.w[i])}.`) } khoa = t + 400; const s = S; if (await lay(e * 4 + Math.floor(n / 3), n % 3)) { s.lc = net.now(); fx.ok(); X.speak(c.w[n], sv.hero, .9); tien(2) } else toast('Có người vừa đặt từ này rồi.') } };
  /* lật thẻ: 3 bàn, mỗi bàn 8 cặp, cặp i nằm ở ô e*3 + i/3 */
  const banThe = (r, e) => { const q = rand(r * 613 + e * 29 + 1), p = tron(KEO, q).slice(0, 8); return { p, t: tron(p.flatMap((_, i) => [[i, 0], [i, 1]]), q) } }, cap = (e, i) => cua(e, e * 3 + Math.floor(i / 3), i % 3);
  const THE = { id: 'the', zh: '翻牌', py: 'fān pái', vi: 'Lật thẻ', ic: '蛋糕', D: 50000, N: 3, luat: 'Lật hai thẻ để tìm chữ Hán và hình giống nhau. Cả phòng chung một bàn, tìm đủ 8 cặp trong 50 giây.', dich: 'Dọn sạch 2 bàn, bạn tìm từ 3 cặp', don: 'cặp',
    het8: e => [0, 1, 2, 3, 4, 5, 6, 7].every(i => cap(e, i)), xong: () => [0, 1, 2].filter(THE.het8).length, diem: () => dem(f => { for (let e = 0; e < 3; e++) for (let i = 0; i < 8; i++) f(cap(e, i)) }), nhan: () => THE.xong() + '/3 bàn', dat: b => THE.xong() >= 2 && b >= 3, mo() {},
    ve(e) {
      const { p, t } = banThe(cur.r, e), m = S.m || (S.m = []); dat($('.bc'), `<div class="the">${t.map(([i, k], j) => { const u = cap(e, i), h = u || m.includes(j); return `<button class="${u ? 'xo' : h ? 'h' : ''}" data-b="l" data-i="${j}"${u ? ' disabled' : ''} aria-label="${h ? p[i][k ? 2 : 0] : 'Thẻ úp ' + (j + 1)}">${h ? (k ? pic(p[i][0]) : `<b class="zh">${p[i][0]}</b>`) + (u ? chu(u) : k ? '' : `<small class="py">${p[i][1]}</small>`) : '<i class="zh">字</i>'}</button>` }).join('')}</div>`, { l: j => THE.lat(e, j) });
      const q = cur.r + '.' + e; if (THE.het8(e) && !xong[q]) { xong[q] = 1; if (con() > 1500) { fx.win(); V.confetti(60); V.praise('太好了！', 'Tài hǎo le!', 'Cả phòng dọn sạch bàn') } }
    },
    async lat(e, j) { const { p, t } = banThe(cur.r, e), s = S, m = s.m; if (m.length > 1 || m.includes(j)) return; m.push(j); fx.tap(); const [i, k] = t[j]; if (!k) noi(p[i][0]); ve(); if (m.length < 2) return; if (t[m[0]][0] === i) { const ok = await lay(e * 3 + Math.floor(i / 3), i % 3); s.m = []; if (ok) { fx.ok(); X.learn(p[i][0], 1); tien(4); toast(`${Z(p[i][0])} ${p[i][1]} là ${p[i][2]}. +4 元`, 1) } ve() } else setTimeout(() => { s.m = []; if (S === s) ve() }, 1000) } };
  /* chạy đúng bên: 15 câu, đứng nửa trái là đúng, nửa phải là sai; mỗi máy tự xem chỗ đứng của mọi người */
  const cauChay = (r, e) => { const q = rand(r * 457 + e * 17 + 9), x = KEO[Math.floor(q() * KEO.length)], d = q() < .5, y = tron(KEO.filter(k => k !== x && k[2] !== x[2]), q)[0], n = 1 + Math.floor(q() * 4), k = q() < .5; if (k) { const z = d ? n : 1 + (n + Math.floor(q() * 3)) % 4, a = qty(z, x[3], x[4]); return { x, n, d, zh: '有' + a[0] + x[0] + '。', py: 'Yǒu ' + a[1] + ' ' + x[1] + '.', vi: `Có ${z} ${X.mv1(x)}${x[2]}.`, that: `có ${n} ${X.mv1(x)}${x[2]}` } } const z = d ? x : y; return { x, n: 1, d, zh: `这是${z[0]}。`, py: `Zhè shì ${z[1]}.`, vi: `Đây là ${z[2]}.`, that: `đây là ${Z(x[0])} ${x[1]}, ${x[2]}` } };
  const CHAY = { id: 'chay', zh: '对不对', py: 'duì bu duì', vi: 'Chạy đúng bên', ic: '足球', D: 10000, N: 15, luat: 'Nhìn hình và nghe câu. Câu đúng thì chạm sàn bên trái để chạy sang, câu sai thì chạy sang bên phải.', dich: 'Đúng từ 10 câu', don: 'câu',
    diem: () => chay[cur.r] || {}, nhan: () => (CHAY.diem()[net.uid] || 0) + '/15 câu', dat: b => b >= 10, mo(e) { if (con() > 3000) noi(cauChay(cur.r, e).zh) },
    ve(e) {
      const c = cauChay(cur.r, e), lo = con() < 2200, tr = me.x < .5; if (lo && !S.x && S.t0) { S.x = 1; const m = chay[cur.r] || (chay[cur.r] = {}); let a = 0, b = 0; Object.keys(ng).forEach(u => { const x = u === net.uid ? me.x : ng[u].d.x; b++; if (x < .5 === c.d) { a++; m[u] = (m[u] || 0) + 1; V.act(ng[u].el, 'jump') } }); if (tr === c.d) { fx.ok(); X.learn(c.x[0], 1); tien(3); toast(`Đúng rồi, ${c.that}. +3 元${b > 1 ? ` (${a}/${b} người đúng)` : ''}`, 1) } else { fx.no(); X.learn(c.x[0], 0); toast(`Chưa đúng, ${c.that}.`) } } if (!lo) S.t0 = 1;
      $('.o0').className = 'o0' + (lo ? c.d ? ' d' : ' s' : ''); dat($('.bc'), `<div class="ch0"><span class="n${c.n}">${pic(c.x[0]).repeat(c.n)}</span><div><b class="zh to">${c.zh}</b>${sv.lv > 1 && !lo ? '' : `<div class="py">${c.py}</div>`}${lo ? `<div>${c.vi}</div><b class="${c.d ? 'dd' : 'ss'}">${c.d ? Z('对') + ' Đúng' : Z('不对') + ' Sai'}</b>` : `<div class="hd">Bạn đang đứng bên <b class="${tr ? 'dd' : 'ss'}">${tr ? Z('对') + ' Đúng' : Z('不对') + ' Sai'}</b></div>`}</div><button class="btn" data-b="n" aria-label="Nghe lại">${SPK}</button></div>`, { n: () => X.speak(c.zh, 'f', .75) });
    } };
  const G = [BAN, DO, GHEP, THE, CHAY], luaChon = r => [r % 5, (r + 2) % 5, (r + 3) % 5];
  // trò của vòng r: ai bấm sớm nhất trong lúc nghỉ của vòng trước thì được chọn, không ai chọn thì lấy trò đầu
  const chonBoi = r => [0, 1, 2].map(i => ({ i, u: ai(K(r) - 1, i, V1(r) - 21000, V1(r) - 3000), l: don[K(r) - 1] && don[K(r) - 1][i] && don[K(r) - 1][i].l })).filter(x => x.u).sort((a, b) => a.l - b.l || a.i - b.i)[0], tro = r => { const c = chonBoi(r); return G[luaChon(r)[c ? c.i : 0]] };
  // chỉ vẽ lại khi có gì thay đổi
  function dat(el, h, f) { if (el.h0 === h) return; el.h0 = h; el.innerHTML = h; bind(el, f || {}) }
  function nhip() {
    if (!net || X.v !== 'chung') return; if (document.hidden) { if (!nhip.h) nhip.h = Date.now(); else if (Date.now() - nhip.h > 60000) { nhip.h = 0; X.home('chung'); toast('Bạn rời phòng vì đã chuyển sang việc khác một lúc.') } return } nhip.h = 0;
    const r = soVong(), t = net.now() - V1(r) - Q.MO; if (!cur || cur.r !== r) { const cu = cur; cur = { r, g: tro(r), t, ph: -1, e: -1 }; if (cu) { net.vong(doan(r)); net.don(K(r - 1) - 1) } } cur.t = t; const g = tro(r); if (g !== cur.g) { cur.g = g; cuoi = '' }
    const ph = t < 0 ? 0 : t < Q.CHOI ? 1 : 2, e = ph === 1 ? Math.floor(t / g.D) : -1, k = r + g.id + ph + '.' + e, tg = $('.tg i');
    if (k !== cuoi) { const cu = cur; if (cu.ph === 1 && cu.e >= 0 && cu.e !== e && g.het) g.het(cu.e); cuoi = k; cur.ph = ph; cur.e = e; S = {}; khoa = 0; vw.classList.toggle('t-ban', g === BAN && ph === 1); $('.o0').hidden = !(g === CHAY && ph === 1); $('.bc').hidden = g === BAN && ph === 1; if (ph === 0) noi(g.zh, 'f', .85); ve(); X.top(); if (ph === 1) g.mo(e); if (ph === 2) ketThuc() } else if (ph === 1 && (g === CHAY || g === DO)) ve();
    if (tg) tg.style.width = (ph === 0 ? -t / Q.MO : ph === 1 ? con() / g.D : (Q.V - Q.MO - t) / (Q.V - Q.MO - Q.CHOI)) * 100 + '%';
  }
  const bang = () => Object.entries(cur.g.diem()).sort((a, b) => b[1] - a[1]);
  function ve() {
    if (!net || !cur || cur.ph < 0 || X.v !== 'chung') return; const g = cur.g; if (cur.ph === 1) { g.ve(cur.e); if ($('.tro0') && $('.tro0').textContent !== nhan()) X.top(); return }
    if (cur.ph === 0) return dat($('.bc'), `<div class="gt">${pic(g.ic)}<div><h3>${Z(g.zh)} ${g.vi}</h3><div class="py">${g.py}</div><p>${g.luat}</p><p class="hn">Mục tiêu: ${g.dich}.</p></div></div>`);
    const b = bang(), c = chonBoi(cur.r + 1), o = luaChon(cur.r + 1); dat($('.bc'), `<div class="kq"><div><h3>Kết quả: ${g.vi}</h3>${b.length ? `<ol>${b.slice(0, 5).map(([u, n]) => `<li${u === net.uid ? ' class="t"' : ''}>${ai1(u)} <b>${n} ${g.don}</b></li>`).join('')}</ol>` : '<p>Vòng này chưa ai có điểm.</p>'}${S.th ? `<p class="gn">Bạn được thưởng ${S.th} 元!</p>` : ''}</div><div><h3>${c ? `${ai1(c.u)} đã chọn ${G[o[c.i]].vi}` : 'Chọn trò tiếp theo'}</h3><div class="ct0">${o.map((x, i) => `<button class="opt${c && c.i === i ? ' ok' : ''}" data-b="c" data-i="${i}"${c ? ' disabled' : ''}>${pic(G[x].ic)}<b>${G[x].vi}</b>${Z(G[x].zh)}</button>`).join('')}</div></div></div>`, { c: async i => { const con = Q.V - Q.MO - cur.t; if (chonBoi(cur.r + 1) || con < 3000) return toast('Sắp vào trò mới rồi.'); fx.tap(); await net.lay(K(cur.r + 1) - 1, i) } });
  }
  function ketThuc() { const b = bang(), h = b.findIndex(x => x[0] === net.uid); if (h < 0 || (sv.chung && sv.chung.v === cur.r)) return; const d = cur.g.dat(b[h][1], h), n = d === true ? 40 : d || 0; if (!n) return; sv.chung = { v: cur.r }; S.th = n; X.xp(20); tien(n); V.confetti(120); fx.win(); V.praise('太好了！', 'Tài hǎo le!', `Thưởng ${n} 元`); ve() }
  const nhan = () => net && cur && cur.ph === 1 ? cur.g.vi + ' ' + cur.g.nhan() : cur ? cur.g.vi : '';
  return { moi, thoat, fit: () => { Object.values(ng).forEach(c => { c.el.style.left = px(c.d.x) + 'px'; c.el.style.bottom = py(c.d.y) + 'px' }) }, get so() { return Object.keys(ng).length }, get nhan() { return nhan() }, get net() { return net }, get cur() { return cur }, get me() { return me }, G, di, gui, donHang, cauDo, cauGhep, banThe, cauChay, giaiDang };
};
