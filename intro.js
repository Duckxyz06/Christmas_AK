// Màn hình mở quà: bấm hộp quà -> nắp bay lên -> ánh sáng -> hiện website
(function(){
  const root=document.documentElement,intro=document.getElementById('giftIntro');
  if(!intro){root.classList.remove('intro-lock');return}
  const btn=document.getElementById('giftBtn'),sparks=document.getElementById('giftSparks');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(let i=0;i<18;i++){const s=document.createElement('i'),a=i/18*Math.PI*2,r=120+Math.random()*130;
    s.style.cssText=`--i:${i};--x:${Math.cos(a)*r|0}px;--y:${Math.sin(a)*r-60|0}px`;sparks.appendChild(s)}
  let opened=false;
  function reveal(){root.classList.remove('intro-lock');intro.classList.add('done');
    setTimeout(()=>{intro.remove();window.dispatchEvent(new Event('resize'))},1100)}
  btn.addEventListener('click',()=>{
    if(opened)return;opened=true;btn.setAttribute('aria-expanded','true');btn.disabled=true;
    intro.classList.add('opening');
    // Phát nhạc ngay trong cú bấm (trình duyệt cho phép vì là thao tác người dùng)
    const m=document.getElementById('musicToggle'),au=document.getElementById('christmasMusic');
    if(m&&au&&au.paused&&m.getAttribute('aria-pressed')!=='true'&&localStorage.getItem('christmas-music')!=='false'){try{au.play().catch(()=>{})}catch(e){}}
    if(reduce){reveal();return}
    setTimeout(()=>intro.classList.add('flash'),900);
    setTimeout(reveal,1700);
  });
})();
