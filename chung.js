// Khu vui chơi: 6 trò, mỗi trò một phòng; người đang online thấy nhau và chơi chung.
// Đề bài được tính từ giờ máy chủ nên máy nào cũng thấy giống nhau, chỉ gửi đi: chỗ đứng, câu nói (số thứ tự) và ai đã trả lời ô nào.
// Mọi thứ nhận từ người khác đều là số hoặc chữ đã kiểm tra, không đưa thẳng vào trang.
// Mỗi vòng: 6 giây đọc luật, 150 giây chơi, 12 giây xem kết quả rồi sang vòng mới của cùng trò. Trò có V, CHOI, O riêng thì theo số riêng đó.
window.LUAT_CHUNG = { E: 1798200000000, V: 168000, MO: 6000, CHOI: 150000, O: 45, G: 60000000, MAX: 8, PHONG: 5 }; // O: số ô ghi của một vòng, G: số thứ tự ô đầu tiên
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
    don(n) { r.child('don').orderByKey().endAt(String(n)).limitToFirst(90).get().then(s => { const g = {}; s.forEach(d => { d.forEach(m => { if (m.val().l < Date.now() + lech - 910000) g[d.key + '/' + m.key] = null }) }); if (Object.keys(g).length) r.child('don').update(g).catch(() => {}) }).catch(() => {}) },
    ra() { clearInterval(tim); nghe.forEach(f => f()); nghe = []; if (bo) bo(); bo = null; if (me) { me.onDisconnect().cancel(); me.remove().catch(() => {}) } me = null; ket = null }
  };
};
window.makeChung = X => {
  const { $, $$, vw, V, sv, A, Z, SPK, pic, dlg, undlg, giai, toast, fx, txt, speak, bind, LOOK, ALL, OUT } = X, Q = LUAT_CHUNG, KEO = [0, 1, 2, 3, 4, 5].flatMap(c => LO[c].items);
  let net = null, tick = 0, ng = {}, don = {}, me = null, cur = null, khoa = 0, xong = {}, S = {}, chay = {}, cuoi = '', vaoLuc = 0, an = 0, phong = '', mangOk = true, dang = 0;
  const rand = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }, tron = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
  const so1 = k => ga && ga[k] || Q[k], V1 = r => Q.E + r * so1('V'), soVong = () => Math.floor((net.now() - Q.E) / so1('V')), K = r => Q.G + r * so1('O'), doan = r => [K(r), K(r + 1) - 1], ke = v => { const r = rand(v * 31 + 7), a = tron(KEO.slice(0, 16), r).slice(0, 6), b = tron(KEO.slice(16), r).slice(0, 6); return tron(a.concat(b), r) };
  // ai đã ghi ô k, chỗ i; bỏ qua lượt ghi nằm ngoài khoảng giờ [a, b]
  const ai = (k, i, a, b) => { const d = don[k] && don[k][i]; return d && typeof d.u === 'string' && d.l >= a - 3000 && d.l < b + 3000 ? d.u : null };
  // ô thứ o của lượt e trong vòng đang chơi
  const cua = (e, o, i) => { const a = V1(cur.r) + Q.MO + e * cur.g.D; return ai(K(cur.r) + o, i, a, a + cur.g.D) };
  const ten = () => { const h = (sv.tzh || '').match(/[\u4e00-\u9fff]/g); return '小' + (h ? h[h.length - 1] : '友') }, maDang = () => { const m = X.ME(); return OUT.map(([k, , a]) => Math.max(0, a.findIndex(o => X.oOn(m, k, Array.isArray(o) ? o[0] : o)))).join('') };
  const giaiDang = s => { const m = { apron: 1 }; s = String(s || ''); OUT.forEach(([k, , a], i) => { const o = a[+s[i]] ?? a[0]; m[k] = Array.isArray(o) ? o[0] : o }); return m }, sach = d => ({ t: /^[\u4e00-\u9fff]{1,4}$/.test(d.t) ? d.t : '小友', d: /^\d{1,12}$/.test(d.d) ? d.d : '0', g: d.g === 'm' ? 'm' : 'f', x: Math.min(1, Math.max(0, +d.x || 0)), y: Math.min(1, Math.max(0, +d.y || 0)), n: d.n && CAUNOI[d.n.c] ? { c: d.n.c, l: +d.n.l || 0 } : null, l: +d.l || 0 });
  const px = x => 60 + x * (X.sw - 120), py = y => 4 + (1 - y) * Math.max(12, (($('.fl') || {}).offsetHeight || 130) - (X.sh > 600 ? 172 : 108));

  /* ---- sảnh khu vui chơi: mỗi trò một phòng ---- */
  const TEN = ['游乐园', 'Khu vui chơi'], dong = () => { undlg(); fx.tap() }, bao = (h, zh = TEN[0], vi = TEN[1]) => dlg(zh, vi, h + '<button class="btn g w" data-b="ok">Được</button>', { back: dong, ok: dong });
  // số phòng có 5 chữ số, chữ số đầu là trò (1 đến 5), riêng trò 6 có chữ số thứ hai là 9; phòng mở cho mọi người là p1 đến p5 và p13
  const MA = /^(p[1-5]|p13|[1-5]\d{4})$/, troMa = p => /^(p.3|\d9)/.test(p) ? 5 : +p.replace('p', '')[0] - 1, CUA = [1, 2, 3, 4, 5].map(i => ['p' + i, `p${i}1`, `p${i}2`]).concat([['p13', 'p23', 'p33']]), soMoi = g => String(g < 5 ? (g + 1) * 10000 + Math.floor(Math.random() * 9000) : (1 + Math.floor(Math.random() * 5)) * 10000 + 9000 + Math.floor(Math.random() * 1000)), songO = l => l.filter(d => d.l > nt.now() - 150000).length; let nt = null, ga = null, dems = 0, moSo = null, so = [], cho = (new URLSearchParams(location.search).get('p') || '');
  if (!MA.test(cho)) cho = '';
  function moi() {
    const L = A.luu(); if (!window.CHUNG_NET && !(L && L.on)) return bao('<p>Khu vui chơi cần đăng nhập và có mạng, nên chỉ mở trong app.</p><p><b>iamboo98.github.io/Gameai</b></p>');
    if (!window.CHUNG_NET && !L.user) return dlg(...TEN, '<p>Vào đây để chơi 6 trò cùng những người đang online. Bạn cần đăng nhập Google trước.</p><p class="hn">Người khác không thấy tên thật hay email của bạn.</p><div class="ac"><button class="btn" data-b="n">Để sau</button><button class="btn g" data-b="y">Đăng nhập</button></div>', { back: dong, n: dong, y: () => { undlg(); L.open() } });
    sanh(); if (cho) { const p = cho; cho = ''; vao(p) }
  }
  // mở app bằng đường dẫn mời
  function coMoi() { if (!cho) return; try { history.replaceState(null, '', location.pathname) } catch (e) {} const g = G[troMa(cho)]; dlg('邀请', 'Lời mời', `<p>Bạn được mời vào ${cho[0] === 'p' ? 'phòng' : `phòng số <b>${cho}</b>,`} trò <b>${g.vi}</b> trong khu vui chơi.</p><div class="ac"><button class="btn" data-b="n">Để sau</button><button class="btn g" data-b="y">Vào phòng</button></div>`, { back: dong, n: dong, y: () => { undlg(); moi() } }) }
  function raPhong() { clearInterval(tick); if (net) try { net.ra() } catch (e) {} net = null; phong = ''; ng = {}; ngc = {}; cur = null }
  function thoat() { raPhong(); clearInterval(dems); dang = 0 }
  const lui = () => phong ? sanh() : X.home('chung');
  function sanh() {
    raPhong(); X.set('chung'); vw.innerHTML = `<div class="wl"></div><div class="fl"></div><div class="cuas">${G.map((g, i) => `<button class="cua1 m${i}" data-b="v" data-i="${i}">${i === 5 ? '<u>Mới</u>' : ''}<b class="zh">${g.zh}</b>${pic(g.ic)}<span>${g.vi}</span><small>${so[i] == null ? '…' : so[i] ? so[i] + ' người' : 'chưa có ai'}</small><em class="btn g">${Z('进')} Vào</em></button>`).join('')}</div><div class="san"><span class="ch me">${veNguoi(X.ME(), 'happy')}<span class="nm rg">${Z(ten())}</span></span></div><button class="btn y noi0" data-b="tao"${moSo ? '' : ' hidden'}>Tạo phòng</button><button class="btn moi0" data-b="nhap"${moSo ? '' : ' hidden'}>Nhập số phòng</button><p class="gy">Chọn cửa để vào chơi. Người khác chỉ thấy nhân vật và tên ${Z(ten())}.</p>`;
    const m = $('.san .ch'); m.style.left = X.sw / 2 + 'px'; m.style.bottom = py(.5) + 'px'; bind(vw, { v: (i, b) => { if (dang) return; const x = X.gx(b); m.classList.toggle('lt', x < X.sw / 2); V.go(m, x, 500); V.walk(m, 500); setTimeout(() => X.v === 'chung' && !phong && vao(CUA[i][0]), 450) }, tao, nhap }); X.top(); clearInterval(dems); dems = setInterval(demSo, 10000); demSo();
  }
  const mang = async () => nt || (nt = await (window.CHUNG_NET || netFirebase)(A.luu()));
  async function demSo() { if (X.v !== 'chung' || phong || document.hidden) return; try { const N = await mang(), a = await Promise.all(CUA.map(c => N.dem(c[0]))); so = a.map(songO); if (!moSo) { moSo = await N.dem('10000').then(() => true, () => false); if (moSo && !phong) $$('.noi0,.moi0').forEach(b => b.hidden = false) } $$('.cua1 small').forEach((e, i) => e.textContent = so[i] ? so[i] + ' người' : 'chưa có ai') } catch (e) { console.warn('chung', e) } }
  function tao() { fx.tap(); dlg('开房间', 'Tạo phòng', `<p>Chọn trò cho phòng của bạn. Bạn sẽ có số phòng để gửi cho bạn bè.</p><div class="ct0 n5">${G.map((g, i) => `<button class="opt" data-b="c" data-i="${i}">${pic(g.ic)}<b>${g.vi}</b>${Z(g.zh)}</button>`).join('')}</div>`, { back: dong, c: i => vao('', i) }, 'big') }
  // hai nút phòng số chỉ hiện khi luật của máy chủ đã cho mở phòng có số
  let go = ''; function nhap() {
    go = ''; fx.tap(); dlg('房间号', 'Nhập số phòng', `<div class="sop">${'<span></span>'.repeat(5)}</div><div class="phim">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button class="opt" data-b="s" data-i="${n}"><b>${n}</b>${Z('零一二三四五六七八九'[n])}</button>`).join('')}</div><div class="ac"><button class="btn" data-b="x">Xoá</button><button class="btn g" data-b="y">Vào phòng</button></div>`, { back: dong, s: n => { if (go.length < 5) { go += n; speak('零一二三四五六七八九'[n], sv.hero, .9) } veSo() }, x: () => { go = go.slice(0, -1); fx.tap(); veSo() }, y: () => { if (!MA.test(go)) return toast(go.length < 5 ? 'Số phòng có 5 chữ số.' : 'Không có phòng này. Số phòng bắt đầu bằng 1 đến 5.'); vao(go) } }, 'mid');
  }
  const veSo = () => $$('.sop span').forEach((e, i) => e.textContent = go[i] || '');
  addEventListener('keydown', e => { if (!$('.sop') || e.ctrlKey || e.metaKey) return; if (/^\d$/.test(e.key)) { go = (go + e.key).slice(0, 5); veSo() } else if (e.key === 'Backspace') { go = go.slice(0, -1); veSo() } else if (e.key === 'Enter' && go.length === 5) { e.preventDefault(); $('.md [data-b=y]')?.click() } });
  const loi = e => { console.warn('chung', e); if (!net && !dang) return; dang = 0; raPhong(); if (X.v !== 'chung') return; sanh(); bao('<p>Chưa vào được phòng. Hãy kiểm tra mạng rồi thử lại sau.</p>') };
  // p: mã phòng có sẵn; không có p thì tạo phòng mới cho trò g
  async function vao(p, g) {
    if (dang) return; dang = 1; const lan = vao.n = (vao.n || 0) + 1, con = () => dang && lan === vao.n && X.v === 'chung', thoi = (h, zh, vi) => { dang = 0; clearTimeout(hen); bao(h, zh, vi) }; fx.tap(); dlg(...TEN, '<p>Đang vào phòng…</p>', {}); const hen = setTimeout(() => con() && loi('qua lau'), 15000), tm = !p;
    try {
      const N = await mang(); if (!con()) return;
      if (tm) { for (let i = 0; i < 6 && !p; i++) { const q = soMoi(g); if (!songO(await N.dem(q))) p = q } }
      else if (p[0] === 'p') { const c = CUA[troMa(p)]; p = ''; for (const d of c) { let n = Q.MAX; try { n = songO(await N.dem(d)) } catch (e) { if (d === c[0]) throw e } if (n < Q.MAX) { p = d; break } } }
      else { const n = songO(await N.dem(p)); if (!con()) return; if (!n) return thoi(`<p>Phòng <b>${p}</b> không có ai. Bạn xem lại số phòng, hoặc nhờ người tạo mở lại phòng nhé.</p>`, '没有人', 'Phòng trống'); if (n >= Q.MAX) p = '' }
      if (!con()) return; if (!p) return thoi(`<p>Phòng đã đủ ${Q.MAX} người. Lát nữa bạn quay lại, hoặc tự tạo phòng mới nhé.</p>`, '客满了', 'Hết chỗ');
      net = N; ng = {}; don = {}; xong = {}; chay = {}; S = {}; cuoi = ''; cur = null; khoa = 0; mangOk = true; me = { t: ten(), d: maDang(), g: sv.hero === 'm' ? 'm' : 'f', x: Math.round((.25 + Math.random() * .5) * 100) / 100, y: Math.round(Math.random() * 100) / 100 }; vaoLuc = N.now(); ga = G[troMa(p)];
      await N.vao(p, { ...me }, { nguoi, don: d => { don = d || {}; ve() }, loi, mang: c => { mangOk = c; const e = $('.mg'); if (e) e.hidden = c }, tu: () => doan(soVong()) }); clearTimeout(hen); if (!con()) { N.ra(); return } dang = 0; phong = p; canh(); N.don(K(soVong() - 1) - 1); if (tm) xemSo(1);
    } catch (e) { clearTimeout(hen); if (lan !== vao.n) return; if (/^\d/.test(p) || tm) if (/permission/i.test(e.message || '')) { net = null; return thoi('<p>Phòng có số chưa mở. Bạn chọn một cửa trong sảnh để chơi trước nhé.</p>') } loi(e) }
  }
  const soPh = () => /^\d/.test(phong) ? phong : '';
  function xemSo(moi) { fx.tap(); dlg('房间号', moi ? 'Phòng đã mở' : 'Số phòng', `<div class="sop">${[...phong].map(n => `<span>${n}</span>`).join('')}</div><p class="tc">${[...phong].map(n => Z('零一二三四五六七八九'[n])).join(' ')}</p><p>Bạn bè vào khu vui chơi, bấm “Nhập số phòng” rồi gõ số này. Phòng mở khi còn người ở trong.</p><div class="ac"><button class="btn" data-b="ok">Vào chơi</button><button class="btn g" data-b="m">Gửi lời mời</button></div>`, { back: dong, ok: dong, m: () => { undlg(); ru() } }) }
  // hàng nút trên cùng
  const dau = () => `<div class="l"><span class="pill" id="pm"><i class="zh">元</i>${sv.money}</span>${phong ? `<span class="pill">${Object.keys(ng).length}/${Q.MAX} người</span>${soPh() ? `<button class="pill" data-b="so">Phòng ${phong}</button>` : ''}<span class="pill star tro0">${nhan()}</span>` : `<span class="pill star">${Z(TEN[0])} ${TEN[1]}</span>`}</div><div class="r"><button class="pill rd" data-b="mu" aria-pressed="${sv.mus !== false}" aria-label="Nhạc nền">♪</button></div><button class="pill x" data-b="back">${Z('回去')} Quay lại</button>`;

  /* ---- trong phòng ---- */
  function canh() {
    X.set('chung'); vw.innerHTML = `<div class="wl"></div><div class="fl"></div><div class="o0" hidden><span>${Z('对')} Đúng</span><span>${Z('不对')} Sai</span></div><div class="shs cs0"></div><div class="dhg"></div><div class="bc"></div><div class="tg"><i></i></div><div class="mg" hidden>Mất mạng, đang nối lại…</div><div class="san"></div><button class="btn y noi0" data-b="noi">${Z('说')} Nói</button><button class="btn moi0" data-b="ru">Mời bạn</button>`; clearInterval(dems);
    bind(vw, { noi: noi0, ru }); $('.fl').onclick = $('.san').onclick = $('.o0').onclick = e => { if (e.target.closest('.ch')) return; const r = $('.fl').getBoundingClientRect(), k = X.k, a = X.rot ? (e.clientY - r.top) / k : (e.clientX - r.left) / k, b = X.rot ? (r.right - e.clientX) / k : (e.clientY - r.top) / k; di((a - 60) / (X.sw - 120), b / $('.fl').offsetHeight) };
    nguoi(ngc); clearInterval(tick); tick = setInterval(nhip, 250); nhip(); X.speak('大家好！', sv.hero, .9);
    if (Object.keys(ng).length < 2) toast('Phòng đang chỉ có bạn. Bạn vẫn chơi được, hoặc bấm “Mời bạn” để rủ thêm người.');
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
  async function ru() { fx.tap(); const g = G[troMa(phong)], url = 'https://iamboo98.github.io/Gameai/?p=' + (soPh() || CUA[troMa(phong)][0]), text = `Vào chơi ${g.vi} cùng mình trong khu vui chơi của game Ông chủ phố Hán ngữ nhé!${soPh() ? ' Số phòng: ' + phong + '.' : ''}`; try { if (navigator.share && matchMedia('(pointer:coarse)').matches) return await navigator.share({ text, url }); await navigator.clipboard.writeText(text + ' ' + url); toast('Đã chép lời mời, bạn dán gửi cho bạn bè nhé.', 1) } catch (e) { if (e.name !== 'AbortError') toast('Gửi bạn bè địa chỉ này nhé: ' + url.slice(8)) } }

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
  /* khách và chủ: từng cặp đóng vai mua bán. Mỗi đơn 5 bước, xong đơn thì đổi vai.
     Bàn t dùng 27 ô từ t*27: đơn j chiếm 3 ô (gọi hàng: chỗ là cách mở lời; đưa hàng, hỏi giá, báo giá; trả tiền), ô 24 và 25 là hai ghế, chỗ 0 đến 2 là người ngồi lần lượt */
  const MOLOI = [['我要', 'wǒ yào', 'Tôi muốn'], ['我想买', 'wǒ xiǎng mǎi', 'Tôi muốn mua'], ['请给我', 'qǐng gěi wǒ', 'Cho tôi']], RE = KEO.filter(x => x[6] <= 30), hoa = s => s[0].toUpperCase() + s.slice(1), dm = {};
  function donDoi(r, t, j) {
    const id = [r, t, j].join(); if (dm[id]) return dm[id]; const q = rand(r * 7919 + t * 131 + j * 17 + 3), n = j < 4 ? 1 : 2, k = tron(RE, q).slice(0, 6), m = k.slice(0, n).map(x => { const c = 1 + Math.floor(q() * (x[6] <= 8 ? 4 : x[6] <= 15 ? 2 : 1)), z = qty(c, x[3], x[4]); return { x, c, so: z[0].slice(0, -x[3].length), sp: z[1].split(' ')[0], z: z[0] + x[0], y: z[1] + ' ' + x[1], v: c + ' ' + X.mv1(x) + x[2] } });
    const tong = m.reduce((a, b) => a + b.c * b.x[6], 0), [gz, gp] = tong === 2 ? ['两', 'liǎng'] : num(tong), la = [...KEO].filter(x => !m.some(b => b.x[3] === x[3])), sl = tron([['一', 'yī'], ['二', 'èr'], ['三', 'sān'], ['四', 'sì']].filter(a => !m.some(b => b.so === a[0])), q), hai = m.some(b => b.c === 2) ? ['二', 'èr'] : sl[0], lt = la[Math.floor(q() * la.length)];
    const so = [...gz].map((c, i) => [c, gp.replace(/([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+)/gi, '$1 ').trim().split(/\s+/)[i] || '']), them = tron([['五', 'wǔ'], ['六', 'liù'], ['七', 'qī'], ['八', 'bā'], ['十', 'shí']].filter(a => !gz.includes(a[0])), q)[0], doi2 = gz === '两' ? ['二', 'èr'] : gz.includes('二') ? ['两', 'liǎng'] : them;
    let tra = [tong]; for (const a of tron([tong + 10, tong + 1, tong + 5, tong * 2, Math.max(1, tong - 1), +String(tong).split('').reverse().join('')], q)) if (a > 0 && !tra.includes(a) && tra.length < 4) tra.push(a);
    return dm[id] = { m, ke: tron(k, q), tong, tra: tron(tra, q), the0: tron([...MOLOI, ...m.flatMap(b => [[b.so, b.sp], [b.x[3], b.x[4]], [b.x[0], b.x[1]]]), ...(n > 1 ? [['和', 'hé']] : []), hai, [lt[3], lt[4]], [k[n][0], k[n][1]]], q), the2: tron([['一共', 'yígòng'], ['多少', 'duōshao'], ['钱', 'qián'], ['什么', 'shénme'], ['几', 'jǐ']], q), the3: tron([['一共', 'yígòng'], ...so, ['块', 'kuài'], ['钱', 'qián'], doi2, ['个', 'gè']], q),
      goi: v => ({ zh: MOLOI[v][0] + m.map(b => b.z).join('和') + '。', py: hoa(MOLOI[v][1]) + ' ' + m.map(b => b.y).join(' hé ') + '.', vi: MOLOI[v][2] + ' ' + m.map(b => b.v).join(' và ') + '.' }), dua: { zh: '给你。', py: 'Gěi nǐ.', vi: 'Của bạn đây.' }, hoi: { zh: '一共多少钱？', py: 'Yígòng duōshao qián?', vi: 'Tất cả bao nhiêu tiền?' }, gia: { zh: `一共${gz}块钱。`, py: `Yígòng ${gp} kuài qián.`, vi: `Tất cả ${tong} tệ.` }, tt: { zh: '给你钱，谢谢！', py: 'Gěi nǐ qián, xièxie!', vi: 'Gửi bạn tiền, cảm ơn!' }, gz };
  }
  // chấm câu người chơi ghép: trả về cách mở lời (số) nếu đúng, lời nhắc (chữ) nếu chưa
  function chamGoi(d, a) {
    const v = MOLOI.findIndex(o => o[0] === a[0]), con = a.slice(1), nh = []; if (!a.length) return 'Chạm vào các từ để ghép thành câu nhé.'; if (v < 0) return `Câu nên bắt đầu bằng lời gọi hàng, như ${Z('我要')} hoặc ${Z('请给我')}.`; if (con.some(w => MOLOI.some(o => o[0] === w))) return 'Chỉ cần một lời mở đầu thôi.';
    let g = []; con.forEach(w => { if (w === '和') { nh.push(g); g = [] } else g.push(w) }); nh.push(g); if (nh.some(g => !g.length)) return `${Z('和')} đứng giữa hai món.`; const du = d.m.slice();
    for (const g of nh) { const x = g.find(w => ALL.some(k => k[0] === w)), i = du.findIndex(b => b.x[0] === x); if (!x) return 'Câu còn thiếu tên món hàng.'; if (i < 0) return `${Z(x)} không có trong danh sách của bạn.`; const b = du[i], dung = [b.so, b.x[3], b.x[0]]; if (g.join() !== dung.join()) { if (g.includes('二') && b.c === 2) return `Đếm đồ vật thì dùng ${Z('两')}, không dùng ${Z('二')}.`; if (g.length < 3) return `Trước ${Z(x)} cần có số và lượng từ.`; if (!g.includes(b.so)) return `Bạn cần mua ${b.v}, xem lại số nhé.`; if (!g.includes(b.x[3])) return `${Z(x)} đi với lượng từ ${Z(b.x[3])} ${b.x[4]}.`; return 'Thứ tự đúng là: số + lượng từ + tên món.' } du.splice(i, 1) }
    return du.length ? `Còn thiếu ${du[0].v}. Nối hai món bằng ${Z('和')}.` : v;
  }
  const chamHoi = a => ['一共多少钱', '多少钱'].includes(a.join('')) ? 0 : a.includes('几') ? `Hỏi giá tiền thì dùng ${Z('多少')}, không dùng ${Z('几')}.` : a.includes('什么') ? `${Z('什么')} là “cái gì”. Hỏi bao nhiêu thì dùng ${Z('多少')}.` : `Hỏi giá: ${Z('多少')} đứng trước ${Z('钱')}.`;
  const chamGia = (d, a) => { const s = a.join('').replace(/^一共/, '').replace(/钱$/, ''); return s === d.gz + '块' ? 0 : a.includes('个') ? `Nói tiền thì dùng ${Z('块')}, không dùng ${Z('个')}.` : !a.includes('块') ? `Sau số tiền cần có ${Z('块')}.` : s.replace('块', '') === d.gz ? `Thứ tự đúng là: số + ${Z('块')} + ${Z('钱')}.` : d.tong === 2 ? `2 tệ nói là ${Z('两块')}.` : `Số tiền là ${d.tong}, xem lại cách đọc số nhé.` };
  const BAN8 = [.38, .62, .14, .86], oB = (t, j, s) => s === 0 ? [t * 27 + j * 3, [0, 1, 2]] : s < 4 ? [t * 27 + j * 3 + 1, [s - 1]] : [t * 27 + j * 3 + 2, [0]], xongB = (t, j, s) => { const [o, c] = oB(t, j, s); for (const i of c) { const u = cua(0, o, i); if (u) return { u, i } } return null };
  const ngoi = (t, g) => { for (let i = 2; i >= 0; i--) { const u = ai(K(cur.r) + t * 27 + 24 + g, i, V1(cur.r), V1(cur.r + 1)); if (u) return { u, i } } return null }, vaiG = (j, s) => (j + (s % 2)) % 2; // ghế phải làm bước s của đơn j
  const banToi = () => { for (let t = 0; t < 4; t++) for (let g = 0; g < 2; g++) { const h = ngoi(t, g); if (h && h.u === net.uid) return { t, g } } return null }, tienDo = t => { for (let j = 0; j < 8; j++) for (let s = 0; s < 5; s++) if (!xongB(t, j, s)) return { j, s, n: j * 5 + s }; return { j: 8, s: 0, n: 40 } };
  const DOI = { id: 'doi', zh: '你买我卖', py: 'nǐ mǎi wǒ mài', vi: 'Khách và chủ', ic: '书包', V: 258000, CHOI: 240000, O: 108, D: 240000, N: 1, luat: 'Chơi theo cặp. Khách xem danh sách bí mật rồi ghép câu tiếng Trung để gọi hàng. Người bán nghe hiểu, lấy đúng món và báo giá. Xong một đơn thì đổi vai.', dich: 'Tự làm đúng 7 lượt', don: 'lượt',
    diem: () => dem(f => { for (let t = 0; t < 4; t++) { const nha = [0, 1].map(g => [0, 1, 2].map(i => ai(K(cur.r) + t * 27 + 24 + g, i, V1(cur.r), V1(cur.r + 1)))); if (!nha[0][0] && !nha[1][0]) continue; for (let j = 0; j < 8; j++) for (let s = 0; s < 5; s++) { const x = xongB(t, j, s); if (x && nha[vaiG(j, s)].includes(x.u)) f(x.u) } } }), nhan: () => { const b = banToi(); return (b ? tienDo(b.t).j : 0) + '/8 đơn' }, dat: b => b >= 7, mo() {},
    // câu vừa nói ở bước n - 1, và ai nói
    cau: (t, n) => { if (n < 1) return null; const j = Math.floor((n - 1) / 5), s = (n - 1) % 5, d = donDoi(cur.r, t, j), x = xongB(t, j, s); return { g: vaiG(j, s), j, s, o: s === 0 ? d.goi(x ? x.i : 0) : [0, d.dua, d.hoi, d.gia, d.tt][s] } },
    nguoiB: (t, g) => { const h = ngoi(t, g); if (h && ng[h.u]) return { u: h.u, ten: Z(ng[h.u].d.t), ve: giaiDang(ng[h.u].d.d), g: ng[h.u].d.g }; const L = LOOK[(cur.r + t * 3) % LOOK.length]; return { may: 1, ten: Z(L[0]), ve: L[3], g: L[2] } },
    // chạy đều mỗi 0,25 giây: xin ghế, nghe bạn cùng cặp, máy đóng thay khi không có ai
    tick(ph) {
      const b = banToi(), now = Date.now();
      if (!b) { if (S.xin && now - S.xin < 900) return; S.xin = now; const co = h => h && ng[h.u], L = []; for (let t = 0; t < 4; t++) for (let g = 0; g < 2; g++) { const h = ngoi(t, g); if (!co(h) && (!h || h.i < 2)) L.push([co(ngoi(t, 1 - g)) ? 0 : 1, t, g, h ? h.i + 1 : 0]) } L.sort((a, c) => a[0] - c[0]); if (L[0]) lay(L[0][1] * 27 + 24 + L[0][2], L[0][3]).then(ok => { if (ok) { S.xin = 0; ve() } }); return }
      if (S.ban !== b.t) { S.ban = b.t; S.tu = now; di(BAN8[b.t] + (b.g ? .055 : -.055), .4) } if (ph !== 1) return;
      const p = tienDo(b.t), ban = DOI.nguoiB(b.t, 1 - b.g), vai = vaiG(p.j, p.s);
      if (S.n !== p.n) { const cu = S.n; S.n = p.n; S.luc = now; S.w = { a: [], sai: 0, gio: {} }; const c = DOI.cau(b.t, p.n); if (c && c.g !== b.g && (cu != null || vai === b.g)) { noi(c.o.zh, ban.g); if (ban.u) V.act(ng[ban.u].el, 'talk', 900) }
        if (cu != null && p.n && p.s === 0) { fx.win(); V.confetti(40); X.xp(5); tien(6); toast(p.j < 8 ? `Xong đơn, +6 元! Đổi vai: giờ bạn là <b>${vai === b.g ? 'khách' : 'người bán'}</b>.` : 'Xong cả 8 đơn, bạn được +6 元!', 1) } }
      if (p.j < 8 && vai !== b.g && ban.may && now - S.tu > 6000 && now - S.luc > 3500 && !S.may) DOI.thay(b.t, p); ve();
    },
    async thay(t, p) { const s = S; if (s.may) return; s.may = 1; const [o, c] = oB(t, p.j, p.s); await lay(o, c[(cur.r + p.j) % c.length]); s.may = 0 },
    async lam(b, p, v, thuong) { const s = S; if (s.gui) return; s.gui = 1; const [o, c] = oB(b.t, p.j, p.s), d = donDoi(cur.r, b.t, p.j); X.speak((p.s === 0 ? d.goi(v) : [0, d.dua, d.hoi, d.gia, d.tt][p.s]).zh, sv.hero, .9); const ok = await lay(o, c[v] ?? c[0]); s.gui = 0; if (!ok) return S === s && !mangOk && toast('Đang mất mạng, chờ một chút nhé.'); fx.ok(); tien(thuong); d.m.forEach(q => X.learn(q.x[0], 1)); if (p.s % 2) X.track('serve') },
    sai(h, el) { S.w.sai++; fx.no(); if (el) V.shake(el); toast(h); ve() },
    ve() {
      const b = banToi(), w = S.w; if (!b || !w) return dat($('.bc'), '<p class="tc">Đang xếp cặp…</p>'); const p = tienDo(b.t), ban = DOI.nguoiB(b.t, 1 - b.g), c = DOI.cau(b.t, p.n); if (S.n !== p.n) return;
      if (p.j > 7) return dat($('.bc'), `<div class="tc"><h3>${Z('太好了！')} Hai bạn đã xong cả 8 đơn</h3><p>Chờ vòng mới để được ghép cặp lại nhé.</p></div>`);
      const d = donDoi(cur.r, b.t, p.j), toi = vaiG(p.j, p.s) === b.g, khach = p.j % 2 === b.g, py = !(sv.lv > 1), nghe = c && c.g !== b.g, hien = py || w.chu || !nghe || !toi, thuong = w.goi ? 2 : 4;
      const trai = `<div class="ban1"><div class="dn"><span class="av">${veNguoi(ban.ve, toi ? 'ok' : 'happy')}</span><div><b>${ban.ten}</b><small>${ban.may ? 'máy đóng vai' : 'bạn cùng cặp'}</small><em class="vai ${khach ? 'k' : 'b'}">Bạn là ${khach ? 'khách' : 'người bán'}</em></div></div>${c ? `<div class="say"><small>${c.g === b.g ? 'Bạn' : ban.ten}:</small> ${hien ? `<b class="zh">${c.o.zh}</b>${py || w.chu ? `<div class="py">${c.o.py}</div>` : ''}` : '<b>Nghe và đoán nhé</b>'}${w.vi ? `<div class="vi">${c.o.vi}</div>` : ''}</div><div class="ac"><button class="btn" data-b="n" aria-label="Nghe lại chậm">${SPK}</button>${hien ? '' : '<button class="btn" data-b="chu">Xem chữ</button>'}${w.vi ? '' : '<button class="btn" data-b="vi">Nghĩa</button>'}<button class="btn" data-b="ct">Cấu trúc</button></div>` : '<p class="hn">Khách gọi hàng trước nhé.</p>'}</div>`;
      const f = { n: () => X.speak(c.o.zh, c.g === b.g ? sv.hero : ban.g, .65), chu: () => { w.chu = 1; ve() }, vi: () => { w.vi = 1; w.chu = 1; ve() }, ct: () => giai(c.o), ho: () => { fx.tap(); DOI.thay(b.t, p) } }; let h = '';
      if (!toi) h = `<div class="cho0"><h3>${ban.ten} đang ${['gọi hàng', 'lấy hàng cho bạn', 'hỏi giá', 'tính tiền', 'trả tiền'][p.s]}…</h3><p>${['Lắng nghe để biết khách cần gì.', 'Bạn chờ nhận hàng nhé.', 'Lát nữa bạn sẽ báo giá.', 'Lắng nghe giá tiền.', 'Bạn chờ nhận tiền nhé.'][p.s]}</p>${!ban.may && Date.now() - S.luc > 30000 ? '<button class="btn" data-b="ho">Chờ lâu quá, để máy làm hộ</button>' : ''}</div>`;
      else if (p.s === 1) {
        const g = w.gio, co = Object.keys(g).length; h = `<div class="de">Nghe khách gọi rồi lấy đúng món, đúng số lượng.</div><div class="ke6">${d.ke.map((x, i) => `<button class="opt" data-b="l" data-i="${i}" aria-label="${x[2]}">${pic(x[0])}${g[i] ? `<em>${g[i]}</em>` : ''}</button>`).join('')}</div><div class="ac"><button class="btn" data-b="x"${co ? '' : ' disabled'}>Bỏ ra</button><button class="btn g" data-b="y"${co ? '' : ' disabled'}>${Z('给你')} Đưa hàng</button></div>`;
        f.l = (i, e) => { g[i] = (g[i] || 0) % 9 + 1; fx.tap(); X.speak(d.ke[i][0], sv.hero, .9); ve() }; f.x = () => { w.gio = {}; fx.tap(); ve() };
        f.y = (i, e) => { const thua = Object.keys(g).find(i => !d.m.some(q => q.x === d.ke[i])), sl = d.m.find(q => (g[d.ke.indexOf(q.x)] || 0) !== q.c); if (thua != null) { X.learn(d.ke[thua][0], 0); return DOI.sai(`Khách không gọi ${Z(d.ke[thua][0])} ${d.ke[thua][1]}, ${d.ke[thua][2]}. Nghe lại nhé.`, e) } if (sl) return DOI.sai(g[d.ke.indexOf(sl.x)] ? `Số lượng ${Z(sl.x[0])} chưa đúng. Nghe lại số nhé.` : 'Còn thiếu một món. Nghe lại nhé.', e); DOI.lam(b, p, 0, thuong) };
      } else if (p.s === 4) {
        h = `<div class="de">Nghe giá rồi chọn đúng số tiền để trả.</div><div class="tra">${d.tra.map((a, i) => `<button class="opt" data-b="t" data-i="${i}"><b>${a} 元</b></button>`).join('')}</div>`; f.t = (i, e) => d.tra[i] === d.tong ? DOI.lam(b, p, 0, thuong) : DOI.sai(`Chưa đúng, giá là ${Z(d.gz + '块')}. Nghe lại nhé.`, e);
      } else {
        const L = [d.the0, 0, d.the2, d.the3][p.s], mau = [d.goi((cur.r + p.j) % 3), 0, d.hoi, d.gia][p.s], de = p.s === 0 ? `<b>Danh sách bí mật:</b> ${d.m.map(q => `<span class="mon">${pic(q.x[0])}${q.v}</span>`).join('')}` : p.s === 2 ? 'Bạn đã nhận đủ hàng. Hãy <b>hỏi tất cả bao nhiêu tiền</b>.' : `Báo giá cho khách: ${d.m.map(q => `<span class="mon">${pic(q.x[0])}${q.c} × ${q.x[6]}</span>`).join('+ ')} = <b>${d.tong} 元</b>`;
        const ac = `<div class="ac">${w.goi ? '' : `<button class="btn" data-b="goi">Gợi ý</button>`}<button class="btn g" data-b="y"${w.a.length ? '' : ' disabled'}>${Z('说')} Nói</button></div>`; h = `${w.goi ? '' : `<div class="de">${de}</div>`}<div class="hd"><div class="dong">${w.a.map((i, k) => `<button data-b="bo" data-i="${k}" aria-label="Bỏ ${L[i][0]}"><b class="zh">${L[i][0]}</b></button>`).join('') || '<i>Chạm từ bên dưới để ghép câu</i>'}</div>${ac}</div><div class="tus">${L.map((x, i) => `<button class="opt${w.a.includes(i) ? ' an' : ''}" data-b="t" data-i="${i}"${w.a.includes(i) ? ' disabled' : ''}><b class="zh">${x[0]}</b>${py ? `<small class="py">${x[1]}</small>` : ''}</button>`).join('')}</div>${w.goi ? `<div class="goi">Câu mẫu: ${Z(mau.zh)} <span class="py">${mau.py}</span></div>` : ''}`;
        f.t = i => { w.a.push(i); fx.tap(); X.speak(L[i][0], sv.hero, .9); ve() }; f.bo = i => { w.a.splice(i, 1); fx.tap(); ve() }; f.goi = () => { w.goi = 1; fx.tap(); X.speak(mau.zh, sv.hero, .7); ve() };
        f.y = (i, e) => { const a = w.a.map(i => L[i][0]), k = p.s === 0 ? chamGoi(d, a) : p.s === 2 ? chamHoi(a) : chamGia(d, a); if (typeof k === 'number') DOI.lam(b, p, k, thuong); else DOI.sai(k, e) };
      }
      dat($('.bc'), `<div class="dv">${trai}<div class="dr">${h}</div></div>`, f);
    } };
  const G = [BAN, DO, GHEP, THE, CHAY, DOI];
  // chỉ vẽ lại khi có gì thay đổi
  function dat(el, h, f) { if (el.h0 === h) return; el.h0 = h; el.innerHTML = h; bind(el, f || {}) }
  function nhip() {
    if (!net || !phong || X.v !== 'chung') return; if (document.hidden) { if (!nhip.h) nhip.h = Date.now(); else if (Date.now() - nhip.h > 60000) { nhip.h = 0; X.home('chung'); toast('Bạn rời phòng vì đã chuyển sang việc khác một lúc.') } return } nhip.h = 0;
    const r = soVong(), t = net.now() - V1(r) - Q.MO; if (!cur || cur.r !== r) { const cu = cur; cur = { r, g: G[troMa(phong)], t, ph: -1, e: -1 }; if (cu) { net.vong(doan(r)); net.don(K(r - 1) - 1) } } cur.t = t; const g = cur.g;
    const ph = t < 0 ? 0 : t < so1('CHOI') ? 1 : 2, e = ph === 1 ? Math.floor(t / g.D) : -1, k = r + g.id + ph + '.' + e, tg = $('.tg i');
    if (k !== cuoi) { const cu = cur; if (cu.ph === 1 && cu.e >= 0 && cu.e !== e && g.het) g.het(cu.e); cuoi = k; cur.ph = ph; cur.e = e; S = {}; khoa = 0; vw.classList.toggle('t-ban', g === BAN && ph === 1); $('.o0').hidden = !(g === CHAY && ph === 1); $('.bc').hidden = g === BAN && ph === 1; if (ph === 0) noi(g.zh, 'f', .85); ve(); X.top(); if (ph === 1) g.mo(e); if (ph === 2) ketThuc() } else if (ph === 1 && (g === CHAY || g === DO)) ve(); if (ph < 2 && g.tick) g.tick(ph);
    if (tg) tg.style.width = (ph === 0 ? -t / Q.MO : ph === 1 ? con() / g.D : (so1('V') - Q.MO - t) / (so1('V') - Q.MO - so1('CHOI'))) * 100 + '%';
  }
  const bang = () => Object.entries(cur.g.diem()).sort((a, b) => b[1] - a[1]);
  function ve() {
    if (!net || !cur || cur.ph < 0 || X.v !== 'chung') return; const g = cur.g; if (cur.ph === 1) { g.ve(cur.e); if ($('.tro0') && $('.tro0').textContent !== nhan()) X.top(); return }
    if (cur.ph === 0) return dat($('.bc'), `<div class="gt">${pic(g.ic)}<div><h3>${Z(g.zh)} ${g.vi}</h3><div class="py">${g.py}</div><p>${g.luat}</p><p class="hn">Mục tiêu: ${g.dich}.</p></div></div>`);
    const b = bang(); dat($('.bc'), `<div class="kq"><div><h3>Kết quả: ${g.vi}</h3>${b.length ? `<ol>${b.slice(0, 5).map(([u, n]) => `<li${u === net.uid ? ' class="t"' : ''}>${ai1(u)} <b>${n} ${g.don}</b></li>`).join('')}</ol>` : '<p>Vòng này chưa ai có điểm.</p>'}</div><div>${pic(g.ic)}${S.th ? `<p class="gn">Bạn được thưởng ${S.th} 元!</p>` : `<p class="hn">Mục tiêu: ${g.dich}.</p>`}<p>Vòng mới sắp bắt đầu. Muốn chơi trò khác thì bấm “Quay lại”.</p></div></div>`);
  }
  function ketThuc() { const b = bang(), h = b.findIndex(x => x[0] === net.uid); if (h < 0 || (sv.chung && sv.chung.v === cur.r)) return; const d = cur.g.dat(b[h][1], h), n = d === true ? 40 : d || 0; if (!n) return; sv.chung = { v: cur.r }; S.th = n; X.xp(20); tien(n); V.confetti(120); fx.win(); V.praise('太好了！', 'Tài hǎo le!', `Thưởng ${n} 元`); ve() }
  const nhan = () => net && cur && cur.ph === 1 ? cur.g.vi + ' ' + cur.g.nhan() : cur ? cur.g.vi : '';
  return { moi, coMoi, thoat, lui, dau, xemSo, fit: () => { const m = !phong && $('.san .ch'); if (m) { m.style.left = X.sw / 2 + 'px'; m.style.bottom = py(.5) + 'px' } Object.values(ng).forEach(c => { c.el.style.left = px(c.d.x) + 'px'; c.el.style.bottom = py(c.d.y) + 'px' }) }, get phong() { return phong }, get nhan() { return nhan() }, get so() { return Object.keys(ng).length }, get net() { return net }, get cur() { return cur }, get me() { return me }, G, di, gui, donHang, cauDo, cauGhep, banThe, cauChay, donDoi, tienDo, banToi, chamGoi, chamGia, giaiDang };
};
