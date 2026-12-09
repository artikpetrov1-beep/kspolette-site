(function(){
var f=document.querySelectorAll('.filters button');
f.forEach(function(b){b.addEventListener('click',function(){
f.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
var v=b.dataset.filter;
document.querySelectorAll('#works .work').forEach(function(w){var s=w.dataset.sold==='1';
w.hidden=!(v==='all'||(v==='sold'?s:!s));});});});
var form=document.getElementById('order-form');
if(form){form.addEventListener('submit',function(e){e.preventDefault();
var d=new FormData(form),t=form.dataset.tpl.replace('{n}',d.get('n')||'').replace('{c}',d.get('c')||'').replace('{m}',d.get('m')||'');
window.open('https://wa.me/'+form.dataset.wa+'?text='+encodeURIComponent(t),'_blank','noopener');});}
})();
