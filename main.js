// main.js - التنقل الموحد لكل صفحات سندكم - عدل هنا بس، بيتعدل في كل الصفحات
const PAGES = [
  {title:'الرئيسية - الزباين', url:'index.html', icon:'🏠'},
  {title:'كل الروابط', url:'links.html', icon:'🔗'},
  {title:'إدارة أعمالي', url:'my-day.html', icon:'📋'},
  {title:'شجرة العائلة', url:'family.html', icon:'🌳'},
  {title:'المحاسبة', url:'accounting.html', icon:'💰'},
  {title:'محاسبة V1', url:'v1-final.html', icon:'📒'},
  {title:'محاسبة V2', url:'v2-kamel.html', icon:'📗'},
  {title:'محاسبة V3', url:'v3.html', icon:'📘'},
  {title:'الخدمات', url:'services.html', icon:'🛠️'},
  {title:'صفحة سندكم', url:'sanadkom.html', icon:'🏠'},
  {title:'المدير', url:'Admin.html', icon:'🔐'},
];

function currentPage(){
  let p = window.location.pathname.split('/').pop() || 'index.html';
  if(p==='' ) p='index.html';
  return p;
}
function go(url){ window.location.href=url; }
function pageIndex(){
  let cur = currentPage();
  let idx = PAGES.findIndex(p=>p.url===cur);
  return idx===-1 ? 0 : idx;
}
function prevPage(){
  let i = pageIndex();
  let prev = (i-1+PAGES.length)%PAGES.length;
  go(PAGES[prev].url);
}
function nextPage(){
  let i = pageIndex();
  let next = (i+1)%PAGES.length;
  go(PAGES[next].url);
}

function addNav(){
  if(document.getElementById('sundkom-nav')) return;
  // شريط فوق - أسهم + رئيسية + مدير
  let top = document.createElement('div');
  top.id='sundkom-nav';
  top.style.cssText='background:#166534;padding:10px;border-radius:12px;margin-bottom:10px;text-align:center;position:sticky;top:0;z-index:999';
  let cur = PAGES[pageIndex()];
  top.innerHTML = `
    <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">
      <button onclick="prevPage()" style="background:#fff;color:#166534;border:0;padding:12px 16px;border-radius:10px;font-weight:800;cursor:pointer;flex:1">◀️ السابق</button>
      <button onclick="go('index.html')" style="background:#f59e0b;color:#fff;border:0;padding:12px 16px;border-radius:10px;font-weight:800;cursor:pointer;flex:1">🏠 الرئيسية</button>
      <button onclick="nextPage()" style="background:#fff;color:#166534;border:0;padding:12px 16px;border-radius:10px;font-weight:800;cursor:pointer;flex:1">التالي ▶️</button>
    </div>
    <div style="color:#fff;font-size:13px;margin-top:6px">انت هسي في: <b>${cur.icon} ${cur.title}</b> - صفحة ${pageIndex()+1} من ${PAGES.length}</div>
    <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:6px">
      <button onclick="go('links.html')" style="background:#fff;color:#166534;border:0;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer">🔗 كل الروابط</button>
      <button onclick="go('my-day.html')" style="background:#fff;color:#166534;border:0;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer">📋 أعمالي</button>
      <button onclick="go('family.html')" style="background:#fff;color:#166534;border:0;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer">🌳 العائلة</button>
      <button onclick="go('Admin.html')" style="background:#dc2626;color:#fff;border:0;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer">🔐 المدير</button>
    </div>`;
  document.body.prepend(top);

  // شريط تحت ثابت - دايماً ظاهر
  let bottom = document.createElement('div');
  bottom.style.cssText='position:fixed;bottom:0;left:0;right:0;background:#166534;padding:10px;display:flex;gap:6px;justify-content:center;z-index:999;flex-wrap:wrap';
  bottom.innerHTML = `
    <button onclick="prevPage()" style="background:#fff;color:#166534;border:0;padding:10px 14px;border-radius:10px;font-weight:800;cursor:pointer">◀️</button>
    <button onclick="go('index.html')" style="background:#fff;color:#166534;border:0;padding:10px 14px;border-radius:10px;font-weight:800;cursor:pointer">🏠 الرئيسية</button>
    <button onclick="go('links.html')" style="background:#fff;color:#166534;border:0;padding:10px 14px;border-radius:10px;font-weight:800;cursor:pointer">🔗 الروابط</button>
    <button onclick="go('my-day.html')" style="background:#f59e0b;color:#fff;border:0;padding:10px 14px;border-radius:10px;font-weight:800;cursor:pointer">📋 أعمالي</button>
    <button onclick="go('Admin.html')" style="background:#dc2626;color:#fff;border:0;padding:10px 14px;border-radius:10px;font-weight:800;cursor:pointer">🔐</button>
    <button onclick="nextPage()" style="background:#fff;color:#166534;border:0;padding:10px 14px;border-radius:10px;font-weight:800;cursor:pointer">▶️</button>`;
  document.body.appendChild(bottom);
  document.body.style.paddingBottom='70px';
}
document.addEventListener('DOMContentLoaded', addNav);
