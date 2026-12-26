// Mạng trước, không có mạng thì dùng bản đã lưu.
const C = 'pho-han-ngu-v17';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'story.js', 'ten.js', 'gio.js', 'cau.js', 'chung.js', 'shops.js', 'tiem-ve.js', 'tiem-vui.js', 'tiem.js', 'luu.js', 'tiem.css']))) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('pho-han-ngu-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || /^(firestore|identitytoolkit|securetoken|apis)\.|(firebaseapp\.com|firebasedatabase\.app)$/.test(new URL(e.request.url).hostname)) return; e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)) } return r }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error()))) });
