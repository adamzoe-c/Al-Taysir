/* إشعار ملفات تعريف الارتباط: خرائط Google لا تُحمّل إلا بعد الموافقة */
(function(){
var get=function(){var m=document.cookie.match(/(?:^|; )consent=(\w+)/);return m&&m[1]},choice=get();
var st=document.createElement('style');
st.textContent='.ck{position:fixed;inset-inline:12px;bottom:12px;z-index:99;max-width:520px;margin:auto;background:#0b2e21;color:#fbf9f0;border-radius:16px;padding:16px;box-shadow:0 10px 30px #0006;text-align:center}.ck p{margin:0 0 10px;font-size:.92rem}.ck button{font:inherit;font-weight:700;border:1px solid #f0a52c;border-radius:99px;padding:6px 22px;margin:4px;cursor:pointer;background:none;color:inherit}';
document.head.appendChild(st);
function maps(){var f=document.getElementById('gm');if(f&&choice=='yes'&&f.getAttribute('src')!=f.dataset.src)f.src=f.dataset.src}
window.showMap=maps;
function both(a,e){return '<span class="ar">'+a+'</span><span class="en">'+e+'</span>'}
function banner(){
  if(document.querySelector('.ck'))return;
  var b=document.createElement('div');b.className='ck';
  b.innerHTML='<p>'+both('نستخدم ملف تعريف ارتباط لحفظ اختيارك. خرائط Google قد تضع ملفاتها إذا وافقت.','We use one cookie to remember your choice. Google Maps may set its own cookies if you accept.')+'</p><button data-c="yes">'+both('أوافق','Accept')+'</button><button data-c="no">'+both('أرفض','Reject')+'</button>';
  b.onclick=function(ev){var x=ev.target.closest('button');if(!x)return;var old=choice;choice=x.dataset.c;document.cookie='consent='+choice+'; max-age=15552000; path=/; SameSite=Lax';b.remove();if(old=='yes'&&choice=='no')location.reload();maps()};
  document.body.appendChild(b);
}
window.cookieSettings=banner;
if(choice)maps();else banner();
})();
