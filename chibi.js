// Chibi pixel-art trên web (ảnh nền trong suốt, assets/chibi/cNN.webp).
(function(){
  const $=id=>document.getElementById(id);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const src=n=>'assets/chibi/c'+String(n).padStart(2,'0')+'.webp?v=1';
  const img=(n,cls)=>{const i=new Image();i.src=src(n);i.alt='';i.decoding='async';i.className='cb'+(cls?' '+cls:'');i.draggable=false;return i};
  const bub=t=>{const b=document.createElement('div');b.className='cb-bub';b.setAttribute('role','note');b.innerHTML='<span></span><i aria-hidden="true"></i>';b.firstChild.textContent=t;return b};
  [1,12,13,15].forEach(n=>{const l=new Image();l.src=src(n)});

  /* 1) Chibi 01 chỉ dẫn */
  (function(){
    const fabTip=$('fabTip'),slideTip=$('slideshowTip'),star=$('star');if(!star)return;
    const g=document.createElement('div');g.id='guideChibi';g.setAttribute('aria-hidden','true');
    const b=bub('');g.append(img(1),b);document.body.appendChild(g);
    const MSG={fab:'Bấm vào chiếc nơ để xem phần trình chiếu siêu cuti nhé!',star:'Xem hết 15 kỷ niệm rồi! Ngôi sao đang sáng đó ✨'};
    let cur=null;
    function want(){
      if($('giftIntro'))return null;
      if(star.classList.contains('star-hint'))return 'star';
      if(fabTip&&!fabTip.hidden&&!document.body.classList.contains('menu-open'))return 'fab';
      if(slideTip&&!slideTip.hidden)return 'slide';
      return null;
    }
    function upd(){
      const w=want();if(w===cur)return;cur=w;
      g.classList.remove('hop','say');void g.offsetWidth;
      if(!w){g.classList.remove('on');return}
      g.classList.add('on');
      if(w==='slide'){g.classList.add('hop');b.style.display='none'}
      else{b.style.display='';b.firstChild.textContent=MSG[w];g.classList.add('hop','say')}
    }
    const mo=new MutationObserver(upd);
    [fabTip,slideTip].forEach(e=>e&&mo.observe(e,{attributes:true,attributeFilter:['hidden']}));
    mo.observe(star,{attributes:true,attributeFilter:['class']});mo.observe(document.body,{attributes:true,attributeFilter:['class']});
    document.addEventListener('gift-opened',()=>setTimeout(upd,1300));setInterval(upd,1500);upd();
  })();

  /* 2) Chibi theo từng kỷ niệm trong khung xem ảnh */
  (function(){
    const v=$('viewer'),nav=$('navCounter'),media=$('media');if(!v||!nav||!media)return;
    const LINES=['Mong Khánh luôn bình an nhé!','Nụ cười này đẹp nhất luôn!','Điều kỳ diệu đang chờ Khánh đó!','Hạnh phúc ghé thăm Khánh mỗi ngày!','Ước mơ nào cũng sẽ thành thật!','Ôm một cái thật ấm áp nè!','May mắn luôn đi cùng Khánh!','Tình bạn đẹp luôn ở bên Khánh!','Khánh can đảm lắm, cố lên!','Khoảnh khắc nhỏ, niềm vui to!','Thật nhiều yêu thương gửi Khánh!','Chúc Khánh luôn khỏe mạnh!','Khởi đầu mới thật rực rỡ nhé!','Hãy luôn tin vào chính mình!','Kỷ niệm đẹp, giữ mãi trong tim!'];
    const c=document.createElement('div');c.id='memChibi';c.setAttribute('aria-hidden','true');
    const b=bub('');let im=img(1);c.append(im,b);v.appendChild(c);
    let fadeT=0,last=0;
    function place(){const h=c.offsetHeight||110;c.style.top=Math.max(4,media.offsetTop+media.offsetHeight-h*.72)+'px'}
    function show(n){
      if(n===last&&c.classList.contains('on'))return;last=n;clearTimeout(fadeT);
      c.classList.remove('on','say','fade');const ni=img(n);im.replaceWith(ni);im=ni;
      b.firstChild.textContent=LINES[n-1]||'Merry Christmas!';place();void c.offsetWidth;
      c.classList.add('on','say');fadeT=setTimeout(()=>c.classList.add('fade'),3000);
    }
    function again(){if(!c.classList.contains('on'))return;clearTimeout(fadeT);c.classList.remove('say','fade');im.style.animation='none';void c.offsetWidth;im.style.animation='';c.classList.add('say');fadeT=setTimeout(()=>c.classList.add('fade'),3000)}
    c.addEventListener('click',again);
    function sync(){const m=/(\d+)\s*\//.exec(nav.textContent||'');if(m&&v.open)show(+m[1]);}
    new MutationObserver(sync).observe(nav,{childList:true,characterData:true,subtree:true});
    if('ResizeObserver' in window)new ResizeObserver(place).observe(media);
    addEventListener('resize',place);
    v.addEventListener('close',()=>{c.classList.remove('on','say','fade');last=0;clearTimeout(fadeT)});
  })();

  /* 5) Chibi 13 giao thư trước khi thư mở; chibi 12 chào trong thư */
  (function(){
    if(!reduce)window.__chibiLetterDelay=2500;
    document.addEventListener('star-video-x',()=>{
      if(reduce)return;
      const old=$('letterCourier');if(old)old.remove();
      const c=document.createElement('div');c.id='letterCourier';c.setAttribute('aria-hidden','true');
      const env=new Image();env.src='assets/letter/envelope-complete.svg';env.alt='';env.className='cbl';
      const b=bub('Thư của Đức gửi An Khánh nè!');c.append(img(13),env,b);document.body.appendChild(c);
      requestAnimationFrame(()=>c.classList.add('run'));
      setTimeout(()=>c.classList.add('stop'),1550);
      setTimeout(()=>c.classList.add('out'),2150);
      setTimeout(()=>c.remove(),2750);
    });
    document.addEventListener('letter-typed',()=>{
      const w=document.querySelector('#letterModal .lt-wrap');if(!w||w.querySelector('#letterChibi'))return;
      const c=document.createElement('div');c.id='letterChibi';c.setAttribute('aria-hidden','true');
      c.append(img(12),bub('Merry Christmas!'));w.appendChild(c);requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.add('on')));
    });
    document.addEventListener('letter-closed',()=>{const c=$('letterChibi');if(c)c.remove()});
  })();

  /* 6) Chibi 15 bước ra từ hộp quà */
  (function(){
    const intro=$('giftIntro'),btn=$('giftBtn');if(!intro||!btn||reduce)return;
    const g=document.createElement('div');g.id='giftChibi';g.setAttribute('aria-hidden','true');
    const im=img(15),b=bub('Merry Christmas, An Khánh!');g.append(im,b);intro.appendChild(g);
    function pos(){const r=btn.getBoundingClientRect(),h=Math.round(Math.min(r.width*.95,innerHeight*.42));
      g.style.left=(r.left+r.width/2)+'px';g.style.top=(r.top+r.height*.42)+'px';im.style.height=h+'px';b.style.bottom=(h+12)+'px'}
    btn.addEventListener('click',()=>{
      pos();
      setTimeout(()=>{pos();g.style.opacity=1;g.classList.add('rise')},2100);
      setTimeout(()=>{g.classList.remove('rise');g.classList.add('wave','say')},3050);
      setTimeout(()=>{g.style.opacity=0},4300);
    },{once:true});
  })();
})();
