(function(){
  let p = location.pathname.toLowerCase();
  if(p.endsWith('index.html') || p.endsWith('/') || p.endsWith('services.html')) return;
  if(sessionStorage.getItem('PAGE_UNLOCKED')==='1') return;
  function getPass(){return String.fromCharCode(48,57,48,54)}
  let div = document.createElement('div');
  div.style.cssText = 'position:fixed;inset:0;background:#0f172a;display:flex;align-items:center;justify-content:center;z-index:9999;padding:12px';
  div.innerHTML = '<div style="background:#fff;padding:22px;border-radius:18px;width:100%;max-width:340px;text-align:center;font-family:system-ui"><h2>🔐 سندكم</h2><p style="color:#666">الصفحة دي خاصة - ادخل كلمة السر</p><input id="pagePass" type="password" inputmode="numeric" maxlength="4" placeholder="••••" style="width:100%;padding:12px;margin:8px 0;border:1px solid #ddd;border-radius:10px;text-align:center;letter-spacing:10px;font-size:24px"><p id="pageErr" style="color:#dc2626;font-weight:800"></p><button id="unlockBtn" style="width:100%;padding:12px;border:0;border-radius:10px;font-weight:800;cursor:pointer;color:#fff;background:#166534">دخول</button><br><br><a href="index.html" style="color:#2563eb;text-decoration:none;font-weight:700">🏠 رجوع للرئيسية - مفتوحة</a></div>';
  document.addEventListener('DOMContentLoaded', function(){
    document.body.appendChild(div);
    let inp = document.getElementById('pagePass');
    function unlock(){ if(inp.value === getPass()){ sessionStorage.setItem('PAGE_UNLOCKED','1'); div.style.display='none'; } else { document.getElementById('pageErr').innerText='❌ غلط'; inp.value=''; } }
    document.getElementById('unlockBtn').onclick = unlock;
    inp.addEventListener('keyup', function(e){ if(e.key==='Enter') unlock(); });
  });
})();
