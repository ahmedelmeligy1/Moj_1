function go(id){const e=document.querySelector(id);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})}
function fq(el){const it=el.closest('.fai'),op=it.classList.contains('op');document.querySelectorAll('.fai.op').forEach(i=>i.classList.remove('op'));if(!op)it.classList.add('op')}
function send(){
  const fn=document.getElementById('fn').value.trim(),fe=document.getElementById('fe').value.trim(),fp=document.getElementById('fp').value.trim(),fs=document.getElementById('fs').value.trim();
  if(!fn||!fe||!fp||!fs){alert('يرجى تعبئة الحقول المطلوبة: الاسم، البريد، الجوال، واسم المتجر');return}
  const msg=`🛍️ *تسجيل بائع جديد - ماركت برو*\n\n👤 *الاسم:* ${fn} ${document.getElementById('fl').value.trim()}\n📧 *البريد:* ${fe}\n📱 *الجوال:* ${fp}\n🏪 *المتجر:* ${fs}\n📦 *الفئة:* ${document.getElementById('fc').value||'لم يحدد'}\n🕐 *الوقت:* ${new Date().toLocaleString('ar-EG')}`;
  window.open(`https://wa.me/966557097096?text=${encodeURIComponent(msg)}`,'_blank');
  const f=document.getElementById('fFrm'),s=document.getElementById('fOk');
  f.style.opacity='0';f.style.transition='opacity .3s';setTimeout(()=>{f.style.display='none';s.style.display='block'},300);
}
const tb=document.getElementById('topBtn');
window.addEventListener('scroll',()=>{tb.style.opacity=scrollY>400?'1':'0';tb.style.pointerEvents=scrollY>400?'auto':'none'},{passive:true});
function openD(){document.body.classList.add('isopen')}
function closeD(){document.body.classList.remove('isopen')}
const dr=document.getElementById('dr');
let sy=0,cy=0,dg=false;
dr.addEventListener('touchstart',e=>{sy=e.touches[0].clientY;dg=true;cy=0},{passive:true});
dr.addEventListener('touchmove',e=>{if(!dg)return;cy=e.touches[0].clientY-sy;if(cy>0){dr.style.transform=`translateY(${cy}px)`;dr.style.transition='none'}},{passive:true});
dr.addEventListener('touchend',()=>{dg=false;dr.style.transition='';dr.style.transform='';if(cy>80)closeD()});
