/* Cho phép mở trang khi mất mạng.
   File của trang: tải bản mới từ mạng trước; mất mạng hoặc mạng quá chậm (3,5 giây) thì dùng bản đã lưu.
   Phông chữ: dùng bản đã lưu trước (phông không đổi). Đổi số phiên bản ở CACHE mỗi khi đổi ?v= trong index.html. */
const CACHE = 'dgdn-v5';
const CORE = ['./', './index.html', './app.css?v=5', './content.js?v=5', './gen.js?v=5', './app.js?v=5',
  './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const keep = (req, res) => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
const saved = req => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    e.respondWith(new Promise(resolve => {
      let done = false;
      const finish = r => { if (!done && r) { done = true; resolve(r); } };
      const slow = setTimeout(() => saved(req).then(finish), 3500);
      fetch(req).then(res => { clearTimeout(slow); finish(keep(req, res)); })
        .catch(() => { clearTimeout(slow); saved(req).then(r => { finish(r || Response.error()); }); });
    }));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => keep(req, res))));
  }
});
