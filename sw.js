// سندكم - الزباين: بدون أزرار فوق - باقي الصفحات: فوق + تحت
self.addEventListener('install', e => {
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate' && !e.request.url.endsWith('.html')) return;

  e.respondWith(
    fetch(e.request).then(async res => {
      let url = e.request.url;
      let isHome = url.endsWith('index.html') || url.endsWith('/') || url.endsWith('sundkom');
      if (isHome) return res;

      // صفحة الزباين - بدون أزرار فوق ولا تحت - نظيفة تماماً
      let isCustomer = url.endsWith('services.html');
      if (isCustomer) return res;

      // ترتيب الصفحات - للمدير وباقي الصفحات فقط
      let pages = ['index.html','services.html','sundkom-final2.html','accounting.html','hayati.html','family.html'];
      let cur = pages.findIndex(p => url.endsWith(p));
      if (cur === -1) cur = 2;

      let prev = cur > 0 ? pages[cur-1] : pages[pages.length-1];
      let next = cur < pages.length-1 ? pages[cur+1] : pages[0];

      let text = await res.text();

      let btns = `
<style>
.sundkom-topbar{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;gap:4px;background:rgba(15,23,42,.95);padding:4px;border-radius:50px;box-shadow:0 4px 12px rgba(0,0,0,.3)}
.sundkom-topbar a{color:#fff!important;text-decoration:none;font-size:11px;font-weight:800;padding:6px 10px;border-radius:50px;white-space:nowrap}
.sundkom-topbar a.home{background:#16a34a}
.sundkom-topbar a.nav{background:#334155}
.sundkom-back-bottom{position:fixed;bottom:14px;left:14px;z-index:9999;background:#0f172a;color:#fff!important;padding:12px 16px;border-radius:50px;font-weight:800;font-size:14px;text-decoration:none;box-shadow:0 4px 12px rgba(0,0,0,.3)}
</style>
<div class="sundkom-topbar">
<a class="nav" href="${prev}">⬅️ السابق</a>
<a class="home" href="index.html">🏠 الرئيسية</a>
<a class="nav" href="${next}">التالي ➡️</a>
</div>
<a href="index.html" class="sundkom-back-bottom">🏠 الرئيسية</a>
`;

      if (text.includes('</body>')) {
        text = text.replace('</body>', btns + '</body>');
      } else {
        text += btns;
      }
      return new Response(text, { headers: res.headers });
    }).catch(() => fetch(e.request))
  );
});
