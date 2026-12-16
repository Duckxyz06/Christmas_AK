// Màn hình mở quà: bấm hộp quà -> nắp bay lên -> ánh sáng -> hiện website
(function(){
  const root=document.documentElement,intro=document.getElementById('giftIntro');
  if(!intro){root.classList.remove('intro-lock');return}
  const btn=document.getElementById('giftBtn'),sparks=document.getElementById('giftSparks');
  for(let i=0;i<28;i++){const s=document.createElement('i'),a=i/28*Math.PI*2,r=120+Math.random()*130;
    s.style.cssText=`--i:${i};--x:${Math.cos(a)*r|0}px;--y:${Math.sin(a)*r-60|0}px`;sparks.appendChild(s)}
  // Âm thanh hiệu ứng tạo bằng WebAudio (không cần file): rung, bật nắp, chuông lấp lánh, whoosh
  // File âm thanh chính do người dùng cung cấp, tải sẵn để phát đúng lúc bấm.
  const giftSfx=new Audio('assets/gift-open-sfx.mp3?v=1');giftSfx.preload='auto';giftSfx.volume=1;
  let ac=null,mix=null;
  function sfxOn(){try{return localStorage.getItem('christmas-music')!=='false'}catch(e){return true}}
  function sfxInit(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();
    mix=ac.createGain();mix.gain.value=.55;mix.connect(ac.destination);if(ac.state==='suspended')ac.resume()}catch(e){ac=null}}
  function noiseBuf(d){const n=ac.sampleRate*d,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;return b}
  function env(g,t,a,peak,dec){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec)}
  function tone(f,t,peak,dec,type,f2){const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);
    if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dec*.8);env(g,t,.008,peak,dec);o.connect(g);g.connect(mix);o.start(t);o.stop(t+dec+.05)}
  function noise(t,dur,peak,f1,f2,q){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf(dur+.1);
    f.type='bandpass';f.Q.value=q||1;f.frequency.setValueAtTime(f1,t);f.frequency.exponentialRampToValueAtTime(f2||f1,t+dur);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+dur*.35);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    s.connect(f);f.connect(g);g.connect(mix);s.start(t);s.stop(t+dur+.1)}
  function bell(f,t,peak,dec){tone(f,t,peak,dec,'sine');tone(f*2.01,t,peak*.35,dec*.6,'sine');tone(f*3.99,t,peak*.12,dec*.35,'sine')}
  function sfxShake(){const t=ac.currentTime;for(let i=0;i<9;i++){const k=t+i*.12;noise(k,.07,.18+i*.03,500+i*120,300,3);tone(110+i*14,k,.07+i*.012,.09,'triangle')}
    const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(520,t+1.05);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.08,t+1);g.gain.exponentialRampToValueAtTime(.0001,t+1.12);o.connect(g);g.connect(mix);o.start(t);o.stop(t+1.2)}
  function sfxOpen(){const t=ac.currentTime;tone(420,t,.5,.28,'sine',90);noise(t,.22,.5,2500,600,.8);
  }
  function sfxWhoosh(){const t=ac.currentTime;noise(t,1.3,.4,250,5200,.7)}
  // Confetti vàng-đỏ-xanh bắn lên từ miệng hộp, rơi xuống cả trên trang web
  function confetti(){
    const r=btn.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),c=document.createElement('canvas');
    c.id='giftConfetti';c.width=innerWidth*dpr;c.height=innerHeight*dpr;document.body.appendChild(c);
    const x=c.getContext('2d');x.scale(dpr,dpr);
    const cols=['#ffd36a','#ffe9a8','#e8312b','#ff6b5f','#2e9d62','#ffffff','#f4b942'];
    const ox=r.left+r.width/2,oy=r.top+r.height*.3,N=innerWidth<600?90:150;
    const ps=Array.from({length:N},()=>{const a=-Math.PI/2+(Math.random()-.5)*1.6,v=7+Math.random()*10;
      return{x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,w:5+Math.random()*7,h:3+Math.random()*5,rot:Math.random()*6,vr:(Math.random()-.5)*.4,col:cols[Math.random()*cols.length|0],t:Math.random()*6,round:Math.random()<.25}});
    const t0=performance.now();let last=t0;
    (function frame(now){
      const dt=Math.min((now-last)/16.7,2.5);last=now;x.clearRect(0,0,innerWidth,innerHeight);let alive=0;
      for(const p of ps){p.vx*=.985;p.vy=p.vy*.985+.2*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;p.t+=.15*dt;
        if(p.y>innerHeight+20)continue;alive++;
        x.save();x.translate(p.x,p.y);x.rotate(p.rot);x.fillStyle=p.col;x.globalAlpha=Math.min(1,(8500-(now-t0))/800);
        if(p.round){x.beginPath();x.arc(0,0,p.w/2.4,0,6.3);x.fill()}else x.fillRect(-p.w/2,-p.h/2*Math.cos(p.t),p.w,p.h*Math.cos(p.t));
        x.restore()}
      if(alive&&now-t0<8500)requestAnimationFrame(frame);else c.remove();
    })(t0);
  }
  let opened=false;
  function reveal(){root.classList.remove('intro-lock');document.dispatchEvent(new Event('gift-opened'));intro.classList.add('done');
    setTimeout(()=>{intro.remove();window.dispatchEvent(new Event('resize'))},1100)}
  btn.addEventListener('click',()=>{
    if(opened)return;opened=true;btn.setAttribute('aria-expanded','true');btn.disabled=true;
    intro.classList.add('shake');
    const sound=sfxOn();if(sound){try{giftSfx.currentTime=0;giftSfx.play().catch(()=>{})}catch(e){}sfxInit();if(ac)sfxShake()}
    // Phát nhạc ngay trong cú bấm (trình duyệt cho phép vì là thao tác người dùng)
    const m=document.getElementById('musicToggle'),au=document.getElementById('christmasMusic');
    if(m&&au&&au.paused&&m.getAttribute('aria-pressed')!=='true'&&localStorage.getItem('christmas-music')!=='false'){try{au.play().catch(()=>{})}catch(e){}}
    // Hạ nhỏ nhạc nền trong lúc phát sfx mở quà, tăng dần lại khi web hiện ra
    const fullVol=.42;if(au&&sound){au.volume=.07;setTimeout(()=>{const t0=performance.now();(function up(){const k=Math.min(1,(performance.now()-t0)/1400);au.volume=.07+(fullVol-.07)*k;if(k<1)requestAnimationFrame(up)})()},4300)}
    setTimeout(()=>{intro.classList.remove('shake');intro.classList.add('opening');confetti();if(sound&&ac)sfxOpen()},1100);
    setTimeout(()=>{intro.classList.add('flash');if(sound&&ac)sfxWhoosh()},4300);
    setTimeout(reveal,5400);
  });
})();
