// Đăng nhập Google và lưu tiến trình lên tài khoản. Không đăng nhập vẫn chơi được, tiến trình nằm trên máy.
// Dự án Firebase riêng của game (pho-han-ngu), lưu ở gameSaves/{uid}. Các khoá dưới đây là công khai, quyền đọc ghi do Firestore Rules quyết định.
window.makeLuu = ({ key, sv, blank, ui, free, changed }) => {
  const CFG = { apiKey: 'AIzaSyAPB4AuzzHrNCnXU0ROGhqEs0BzUmiAM9k', authDomain: 'pho-han-ngu.firebaseapp.com', projectId: 'pho-han-ngu', messagingSenderId: '1004905970859', appId: '1:1004905970859:web:30be0b845d31650e614bee' };
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-', DOC = `https://firestore.googleapis.com/v1/projects/${CFG.projectId}/databases/(default)/documents/gameSaves/`, MK = key + '-tk2'; // '-tk' là của dự án cũ, tài khoản có mã khác
  const DBU = 'https://pho-han-ngu-default-rtdb.asia-southeast1.firebasedatabase.app';
  let auth = null, me = null, meta = {}, state = 'off', frozen = false, timer = 0, busy = null, clash = null, asking = false, first;
  try { meta = JSON.parse(localStorage.getItem(MK) || '{}') } catch (e) {}
  const put = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} }, keep = o => { Object.assign(meta, o); put(MK, JSON.stringify(meta)) }, set = s => { state = s; const e = document.querySelector('.tkst'); if (e) e.textContent = TXT[s]; changed() };
  const played = o => !!(o && (o.days || o.done || Object.keys(o.words || {}).length)), esc = t => String(t || '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  const now = () => JSON.stringify(sv), dirty = () => meta.dirty || false;
  const L = {
    get on() { return !!auth }, get user() { return me }, get state() { return state }, get frozen() { return frozen }, get linked() { return !!meta.uid }, get label() { return me ? (me.displayName || me.email || '?').trim()[0].toUpperCase() : '' },
    // gọi mỗi lần game lưu xuống máy
    touch() { if (frozen) return; const d = now(); if (meta.uid && d !== L.last) { L.last = d; if (!meta.dirty) keep({ dirty: true }) } if (me && !clash) { clearTimeout(timer); timer = setTimeout(push, 4000) } },
    db: async () => { if (!firebase.database) await js(SDK + 'database-compat.js'); return firebase.app('pho-han-ngu').database(DBU) }, // dùng cho cửa hàng chung
    ready: ms => Promise.race([first, new Promise(r => setTimeout(r, ms))]), check, push, open, idle: () => { if (clash && !asking && free()) ask(clash) }
  };
  L.last = now();
  async function call(method, q = '', body, keepalive) { const t = await me.getIdToken(), c = new AbortController(), k = setTimeout(() => c.abort(), 12000); try { return await fetch(DOC + me.uid + q, { method, body, keepalive, signal: c.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' } }) } finally { clearTimeout(k) } }
  const bad = r => { if (r.status === 403 || r.status === 401) set('deny'); else set('net') };
  // chỉ ghi khi bản trên tài khoản chưa bị máy khác đổi
  function push(hide) {
    clearTimeout(timer); if (!me || frozen || clash) return Promise.resolve(); if (busy) return busy.then(() => dirty() && !hide ? push() : 0); if (meta.uid !== me.uid || !dirty()) return Promise.resolve();
    const data = now(); set('busy');
    return busy = (async () => {
      try {
        const body = JSON.stringify({ fields: { data: { stringValue: data }, at: { integerValue: String(Date.now()) } } }), r = await call('PATCH', '?currentDocument.' + (meta.rev ? 'updateTime=' + encodeURIComponent(meta.rev) : 'exists=false'), body, !!hide && body.length < 60000);
        if (r.ok) { const j = await r.json(); keep({ rev: j.updateTime, dirty: now() !== data }); set('ok') } else if ([404, 409, 412].includes(r.status) || r.status === 400 && /PRECONDITION/.test(await r.text())) { busy = null; await check() } else bad(r)
      } catch (e) { set('net') }
    })().finally(() => { busy = null });
  }
  function use(data, rev) { frozen = true; put(key + '-bak', localStorage.getItem(key) || ''); put(key, data); keep({ uid: me.uid, rev, dirty: false }); location.reload() }
  // so bản trên tài khoản với bản trên máy
  let ck = null; function check() { return ck || (ck = compare().finally(() => { ck = null })) }
  async function compare() {
    if (!me || frozen || busy) return; let r, j; const u = me; set('busy');
    try { r = await call('GET'); if (me !== u) return; if (!r.ok && r.status !== 404) return bad(r); j = r.ok ? await r.json() : null } catch (e) { return set('net') }
    const other = meta.uid && meta.uid !== me.uid;
    if (!j) { if (other) { frozen = true; put(key + '-bak', localStorage.getItem(key) || ''); put(key, JSON.stringify(blank)); keep({ uid: me.uid, rev: '', dirty: true }); return location.reload() } keep({ uid: me.uid, rev: '', dirty: true }); return push() }
    const data = j.fields.data.stringValue, rev = j.updateTime; let c; try { c = JSON.parse(data) } catch (e) { return set('net') }
    if (!other && meta.uid && meta.rev === rev) { set('ok'); return dirty() ? push() : 0 }
    if (data === now()) { keep({ uid: me.uid, rev, dirty: false }); return set('ok') }
    if (other || !played(sv) || meta.uid && !dirty()) { if (!free()) { clash = { data, rev, c, auto: 1 }; return set('ok') } return use(data, rev) }
    clash = { data, rev, c }; set('ask'); L.idle();
  }
  const sum = o => `Ngày ${(o.days || 0) + 1} · ${o.money} 元 · ${o.own ? Object.keys(o.own).length + ' tiệm' : 'chặng ' + (o.mo || 1)} · ${Object.keys(o.words || {}).length} từ`;
  function ask(k) {
    if (k.auto && !dirty()) return use(k.data, k.rev); asking = true;
    ui('存档', 'Chọn tiến trình', `<p>Tài khoản này đã có tiến trình khác với trên máy. Bạn muốn chơi tiếp bản nào?</p>`, [['a', `<b>Bản trên tài khoản</b><br><small>${sum(k.c)}</small>`, 1], ['b', `<b>Bản trên máy này</b><br><small>${sum(sv)}</small>`]], a => { asking = false; clash = null; if (a === 'a') return use(k.data, k.rev); if (a !== 'b') return set('ask'), clash = k; put(key + '-bak', k.data); keep({ uid: me.uid, rev: k.rev, dirty: true }); push() });
  }
  const ERR = { 'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ đăng nhập.', 'auth/cancelled-popup-request': 'Bạn đã đóng cửa sổ đăng nhập.', 'auth/popup-blocked': 'Trình duyệt đang chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên rồi bấm lại.', 'auth/network-request-failed': 'Không có mạng. Hãy thử lại sau.', 'auth/user-disabled': 'Tài khoản này đang bị khoá.' };
  const TXT = { off: '', busy: 'Đang lưu…', ok: 'Đã lưu lên tài khoản.', ask: 'Tài khoản có một tiến trình khác, hãy chọn bản muốn chơi.', net: 'Chưa kết nối được. Tiến trình vẫn còn trên máy, có mạng sẽ tự lưu lên.', deny: 'Chưa lưu được vì máy chủ chưa mở chỗ lưu cho game. Tiến trình vẫn còn trên máy này.' };
  function open(msg) {
    const zalo = /FBAN|FBAV|Zalo|Instagram|Line\/|; wv\)/i.test(navigator.userAgent), m = msg ? `<p class="hn">${esc(msg)}</p>` : '';
    if (!me) return ui('登录', 'Lưu tiến trình', `<p>Đăng nhập Google để chơi tiếp trên máy khác. Tiến trình đang có trên máy này sẽ được mang theo.</p>${zalo ? '<p class="hn">Google không cho đăng nhập trong Zalo hoặc Facebook. Hãy mở trang này bằng Chrome hoặc Safari.</p>' : ''}${m}`, [['in', 'Đăng nhập bằng Google', 1], ['x', 'Để sau']], a => a === 'in' && login());
    ui('账号', 'Tài khoản', `<p><b>${esc(me.displayName || 'Người chơi')}</b><br><small>${esc(me.email)}</small></p><p class="tkst">${TXT[state]}</p>${m}`, clash ? [['c', 'Chọn tiến trình', 1], ['out', 'Đăng xuất']] : [['s', 'Lưu ngay', 1], ['out', 'Đăng xuất'], ['x', 'Đóng']], async a => {
      if (a === 'c') return ask(clash); if (a === 's') { keep({ dirty: true }); await (meta.uid === me.uid && state !== 'deny' ? push() : check()); return clash || frozen ? 0 : open() }
      if (a === 'out') { await push(); if (dirty() && !msg) return open('Có phần chưa lưu lên tài khoản, vẫn giữ trên máy này. Bấm “Đăng xuất” lần nữa để thoát.'); await auth.signOut() }
    });
  }
  function login() { const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); auth.signInWithPopup(p).then(async () => { for (let i = 0; i < 75 && (state === 'off' || state === 'busy'); i++) await new Promise(r => setTimeout(r, 200)); if (!clash && !frozen) open() }).catch(e => open(ERR[e.code] || 'Chưa đăng nhập được (' + (e.code || e.message) + ').')) }
  const js = u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s) });
  first = (async () => {
    if (/claude/.test(location.hostname) || !/^https?:$/.test(location.protocol)) return; 
    try {
      await js(SDK + 'app-compat.js'); await js(SDK + 'auth-compat.js'); auth = firebase.initializeApp(CFG, 'pho-han-ngu').auth(); auth.languageCode = 'vi';
      await new Promise(ok => auth.onAuthStateChanged(async u => { me = u; clash = null; if (u) await check(); else set('off'); changed(); ok() }));
    } catch (e) { console.warn('luu', e); changed() }
  })();
  addEventListener('visibilitychange', () => { if (!me) return; if (document.visibilityState === 'hidden') push(1); else check() }); addEventListener('online', () => me && check()); setInterval(L.idle, 1500);
  return L;
};
