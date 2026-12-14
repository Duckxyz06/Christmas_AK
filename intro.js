// Màn hình mở quà: bấm hộp quà -> nắp bay lên -> ánh sáng -> hiện website
(function(){
  const root=document.documentElement,intro=document.getElementById('giftIntro');
  if(!intro){root.classList.remove('intro-lock');return}
  const btn=document.getElementById('giftBtn'),sparks=document.getElementById('giftSparks');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(let i=0;i<28;i++){const s=document.createElement('i'),a=i/28*Math.PI*2,r=120+Math.random()*130;
    s.style.cssText=`--i:${i};--x:${Math.cos(a)*r|0}px;--y:${Math.sin(a)*r-60|0}px`;sparks.appendChild(s)}
  // Confetti vàng-đỏ-xanh bắn lên từ miệng hộp, rơi xuống cả trên trang web
  function confetti(){
    const r=btn.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),c=document.createElement('canvas');
    c.id='giftConfetti';c.width=innerWidth*dpr;c.height=innerHeight*dpr;document.body.appendChild(c);
    const x=c.getContext('2d');x.scale(dpr,dpr);
    const cols=['#ffd36a','#ffe9a8','#e8312b','#ff6b5f','#2e9d62','#ffffff','#f4b942'];
    const ox=r.left+r.width/2,oy=r.top+r.height*.3,N=innerWidth<600?90:150;
    const ps=Array.from({length:N},()=>{const a=-Math.PI/2+(Math.random()-.5)*1.6,v=9+Math.random()*13;
      return{x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,w:5+Math.random()*7,h:3+Math.random()*5,rot:Math.random()*6,vr:(Math.random()-.5)*.4,col:cols[Math.random()*cols.length|0],t:Math.random()*6,round:Math.random()<.25}});
    const t0=performance.now();let last=t0;
    (function frame(now){
      const dt=Math.min((now-last)/16.7,2.5);last=now;x.clearRect(0,0,innerWidth,innerHeight);let alive=0;
      for(const p of ps){p.vx*=.985;p.vy=p.vy*.985+.38*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;p.t+=.15*dt;
        if(p.y>innerHeight+20)continue;alive++;
        x.save();x.translate(p.x,p.y);x.rotate(p.rot);x.fillStyle=p.col;x.globalAlpha=Math.min(1,(5200-(now-t0))/800);
        if(p.round){x.beginPath();x.arc(0,0,p.w/2.4,0,6.3);x.fill()}else x.fillRect(-p.w/2,-p.h/2*Math.cos(p.t),p.w,p.h*Math.cos(p.t));
        x.restore()}
      if(alive&&now-t0<5200)requestAnimationFrame(frame);else c.remove();
    })(t0);
  }
  let opened=false;
  function reveal(){root.classList.remove('intro-lock');intro.classList.add('done');
    setTimeout(()=>{intro.remove();window.dispatchEvent(new Event('resize'))},1100)}
  btn.addEventListener('click',()=>{
    if(opened)return;opened=true;btn.setAttribute('aria-expanded','true');btn.disabled=true;
    intro.classList.add('shake');
    // Phát nhạc ngay trong cú bấm (trình duyệt cho phép vì là thao tác người dùng)
    const m=document.getElementById('musicToggle'),au=document.getElementById('christmasMusic');
    if(m&&au&&au.paused&&m.getAttribute('aria-pressed')!=='true'&&localStorage.getItem('christmas-music')!=='false'){try{au.play().catch(()=>{})}catch(e){}}
    if(reduce){intro.classList.add('opening');reveal();return}
    setTimeout(()=>{intro.classList.remove('shake');intro.classList.add('opening');confetti()},650);
    setTimeout(()=>intro.classList.add('flash'),1900);
    setTimeout(reveal,2700);
  });
})();
