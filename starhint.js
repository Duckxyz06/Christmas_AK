// Xem hết 15 kỷ niệm (trình chiếu hoặc mở từng ảnh) -> hiện hướng dẫn bấm vào ngôi sao.
(function(){
  const star=document.getElementById('star');if(!star)return;
  const seen=new Set();let shown=false,done=false,raf=0,tip=null;
  function parse(t){const m=/(\d+)\s*\/\s*(\d+)/.exec(t||'');return m?{n:+m[1],total:+m[2]}:null}
  function note(text){
    if(done||shown)return;const p=parse(text);if(!p||!p.total)return;seen.add(p.n);
    if(seen.size>=p.total)show();
  }
  function show(){
    shown=true;
    tip=document.createElement('div');tip.id='starTip';tip.setAttribute('role','note');
    tip.innerHTML='Bấm vào ngôi sao nhé ✨<i aria-hidden="true"></i>';document.body.appendChild(tip);
    star.classList.add('star-hint');
    (function follow(){
      if(!tip)return;
      const r=star.getBoundingClientRect(),w=tip.offsetWidth,x=Math.max(10+w/2,Math.min(innerWidth-10-w/2,r.left+r.width/2));
      tip.style.left=x+'px';tip.style.top=(r.bottom+12)+'px';
      tip.style.setProperty('--ax',(r.left+r.width/2-(x-w/2))+'px');
      raf=requestAnimationFrame(follow)})();
  }
  function hide(){done=true;star.classList.remove('star-hint');cancelAnimationFrame(raf);if(tip){tip.remove();tip=null}}
  ['slideCounter','navCounter'].forEach(id=>{
    const el=document.getElementById(id);if(!el)return;
    new MutationObserver(()=>note(el.textContent)).observe(el,{childList:true,characterData:true,subtree:true});
    note(el.textContent);
  });
  star.addEventListener('click',()=>{if(shown)hide()},true);
  document.addEventListener('star-video-open',()=>{if(shown)hide()});
})();
