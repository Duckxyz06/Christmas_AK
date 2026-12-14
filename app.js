// Remove obsolete gift elements if a browser retained an earlier HTML version.
document.querySelectorAll('#giftStill,#giftCanvas,.gift-boxes,.gift-spin-canvas,img[src*="gift-boxes.webp"]').forEach(el=>el.remove());
const wishes = [
  [
    "Bình an",
    "Chúc An Khánh một mùa Giáng sinh thật bình yên, nơi mọi lo lắng đều dịu lại và trái tim luôn được sưởi ấm.",
    "Peace",
    "Wishing you a peaceful Christmas, An Khánh, where all your worries fade away and your heart is always filled with warmth."
  ],
  [
    "Nụ cười",
    "Chúc An Khánh sẽ sống một cuộc đời mà khi ngoảnh đầu nhìn lại sẽ cười nhiều hơn nuối tiếc.",
    "Smiles",
    "May you live a life that, when you look back on it, gives you more reasons to smile than things to regret."
  ],
  [
    "Điều kỳ diệu",
    "Phước được tạo ra từ sự tích lũy từ nhiều đời và nó cũng xuất phát từ những sự tích cực. Chúc an Khánh sẽ luôn tích cực giữa cuộc đời này dù bao nhiêu giông bão đi nữa.",
    "Miracles",
    "Blessings are built up over many lifetimes, and they also grow from the positivity we bring into the world. No matter how many storms life brings your way, An Khánh, I hope you never lose your positive outlook."
  ],
  [
    "Hạnh phúc",
    "Gian nan nuôi chí lớn, tích cực nuôi tâm hồn mạnh mẽ, mỉm cười mỗi ngày thì sẽ vượt qua hết tiêu cực đó nhen.",
    "Happiness",
    "Hardships build determination, and positivity nurtures a resilient soul. Keep smiling every day, and little by little, you’ll overcome all that negativity, okay?"
  ],
  [
    "Ước mơ",
    "Hãy để những mục tiêu, kỳ vọng trở thành một việc mà An Khánh có thể làm hằng ngày sau này.",
    "Dreams",
    "May the things you dream of and aspire to today become part of your everyday life someday, An Khánh."
  ],
  [
    "Ấm áp",
    "Giữa những ngày se lạnh, mong An Khánh luôn tìm được một nơi ấm áp để trở về và những người thật lòng để sẻ chia.",
    "Warmth",
    "On chilly days, may you always have a warm place to come home to and genuine people to share your thoughts and feelings with."
  ],
  [
    "May mắn",
    "May mắn chỉ là một phụ kiện cho sự cố gắng và kỷ luật, mong An Khánh luôn được trang bị phụ kiện này trong mọi việc mình làm.",
    "Good Luck",
    "Think of luck as a little accessory that complements hard work and discipline. I hope you always have that special accessory with you in everything you do."
  ],
  [
    "Tình bạn",
    "Chúc những tình bạn đẹp luôn bền lâu, để dù thời gian có trôi qua, An Khánh vẫn có thật nhiều chuyện để kể. Rắn độc, mãng xà hãy tránh xa An Khánh raaa",
    "Friendship",
    "May your beautiful friendships stand the test of time, so that no matter how many years go by, you’ll always have plenty of stories to tell. And to all the snakes and toxic people out there, stay far, far away from An Khánh!"
  ],
  [
    "Can đảm",
    "Chúc An Khánh luôn đủ can đảm để thử điều mới, đủ kiên nhẫn trước khó khăn và đủ dịu dàng với chính mình. \"Lửa thử vàng, gian nan thử sức\"",
    "Courage",
    "May you always have the courage to try new things, the patience to face challenges, and the kindness to be gentle with yourself.\n\n“Gold is tested by fire, and strength by adversity.”"
  ],
  [
    "Khoảnh khắc",
    "Mong mỗi ngày An Khánh đều có một khoảnh khắc xinh đẹp để đăng lên MXH từ những điều tích cực xung quanh đến sự dễ thương mà cuộc đời đem lại.",
    "Little Moments",
    "I hope every day brings you a lovely little moment worth sharing on social media, whether it’s the positivity around you or the adorable surprises life has in store for you."
  ],
  [
    "Yêu thương",
    "Chúc bạn được yêu thương theo cách bạn xứng đáng, được lắng nghe và được là chính mình.",
    "Love",
    "May you be loved the way you deserve, truly heard, and free to be yourself."
  ],
  [
    "Sức khỏe",
    "Mong An Khánh luôn khỏe mạnh, ăn ngon, ngủ yên và thức dậy với trái tim nhẹ nhõm mỗi sáng.",
    "Good Health",
    "May you always be healthy, enjoy your meals, sleep peacefully, and wake up every morning with a light heart."
  ],
  [
    "Khởi đầu mới",
    "Chúc năm mới mở ra thật nhiều cơ hội, những chuyến đi đáng nhớ và hành trình đầy màu sắc trên chuyến hành trình của cô giáo nhỏ.",
    "New Beginnings",
    "May the New Year bring you countless opportunities, unforgettable trips, and colorful adventures as you continue your journey, little teacher."
  ],
  [
    "Niềm tin",
    "Mong dù có những lúc mọi thứ không như ý, An Khánh vẫn giữ được niềm tin rằng những điều tốt đẹp đang ở phía trước.",
    "Faith",
    "Even when things don’t go as planned, I hope you never lose faith that wonderful things are still waiting for you up ahead."
  ],
  [
    "Kỷ niệm",
    "Chúc An Khánh sẽ có thêm thật nhiều kỷ niệm đẹp, để mỗi mùa Giáng sinh nhìn lại đều thấy lòng mình ấm áp.",
    "Memories",
    "May you make many more beautiful memories, An Khánh, so that every Christmas, looking back on them fills your heart with warmth."
  ]
];
const $=id=>document.getElementById(id);
// Allow an old cached document to display the bilingual text as well.
if(!$('wishTitleEn')&&$('wishText')){
 const area=document.createElement('div');
 area.innerHTML='<div class="wish-language-divider" aria-hidden="true">✧</div><section class="wish-language wish-en" lang="en"><span class="language-label">ENGLISH</span><h3 id="wishTitleEn"></h3><p id="wishTextEn"></p></section>';
 $('wishText').insertAdjacentElement('afterend',area);
}

let opened=new Set();try{opened=new Set(JSON.parse(localStorage.getItem('christmas-memories-v1')||'[]').filter(n=>Number.isInteger(n)&&n>=0&&n<memories.length))}catch{}
let active=0,lastFocus=null;
const coords=[[50,19,-7],[43,30,8],[59,30,-6],[34,42,-9],[50,42,5],[66,42,-6],[27,54,7],[42,54,-5],[58,54,8],[73,54,-8],[17,68,-7],[33,68,5],[50,68,-6],[67,68,7],[83,68,-5]];
const photoButtons=memories.map((m,i)=>{
 const button=document.createElement('button');button.type='button';button.className='ornament';button.dataset.index=i;button.setAttribute('aria-label','Mở ảnh '+(i+1)+': '+wishes[i][0]);
 const [x,y,r]=coords[i];button.style.cssText='--x:'+x+'%;--y:'+y+'%;--r:'+r+'deg';
 const img=document.createElement('img');img.src=m.thumb;img.alt='';button.append(img);$('ornaments').append(button);button.addEventListener('click',e=>{if(!window.treeWasDragged)openMemory(i)});return button;
});
function update(){photoButtons.forEach(b=>b.classList.toggle('opened',opened.has(+b.dataset.index)))}
function openMemory(i){active=(i+memories.length)%memories.length;const m=memories[active];opened.add(active);try{localStorage.setItem('christmas-memories-v1',JSON.stringify([...opened]))}catch{}update();$('media').replaceChildren();const media=document.createElement(m.type==='video'?'video':'img');media.src=m.src;media.alt='Kỷ niệm '+(active+1);$('media').append(media);$('wishTitle').textContent=wishes[active][0];$('wishText').textContent=wishes[active][1];$('wishTitleEn').textContent=wishes[active][2];$('wishTextEn').textContent=wishes[active][3];$('position').textContent=(m.type==='video'?'VIDEO':'KỶ NIỆM')+' '+String(active+1).padStart(2,'0');$('navCounter').textContent=(active+1)+' / '+memories.length;if(!$('viewer').open){lastFocus=document.activeElement;$('viewer').showModal();$('close').focus()}$('viewer').scrollTop=0}
$('close').onclick=()=>$('viewer').close();$('next').onclick=()=>openMemory(active+1);$('prev').onclick=()=>openMemory(active-1);$('viewer').addEventListener('click',e=>{if(e.target===$('viewer')){const r=$('viewer').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('viewer').close()}});$('viewer').addEventListener('close',()=>{$('media').replaceChildren();lastFocus?.focus()});document.addEventListener('keydown',e=>{if($('viewer').open){if(e.key==='ArrowRight')openMemory(active+1);if(e.key==='ArrowLeft')openMemory(active-1)}});
// Preferences stay local; the music uses the browser's real playback state.
const audio=$('christmasMusic'),musicToggle=$('musicToggle'),snowToggle=$('snowToggle');
const getPref=(key,fallback)=>{try{const v=localStorage.getItem(key);return v===null?fallback:v==='true'}catch{return fallback}};
const savePref=(key,v)=>{try{localStorage.setItem(key,String(v))}catch{}};
let snowOn=getPref('christmas-snow',!matchMedia('(prefers-reduced-motion: reduce)').matches);
function syncSnow(){document.body.classList.toggle('no-snow',!snowOn);document.body.classList.toggle('snow-enabled',snowOn);snowToggle.setAttribute('aria-pressed',String(snowOn));$('snowLabel').textContent=snowOn?'Tuyết: Bật':'Tuyết: Tắt';snowToggle.title=snowOn?'Tắt tuyết rơi':'Bật tuyết rơi'}
snowToggle.onclick=()=>{snowOn=!snowOn;savePref('christmas-snow',snowOn);syncSnow()};syncSnow();
audio.volume=.42;let wantsMusic=getPref('christmas-music',true);
function syncMusic(){const playing=!audio.paused&&!audio.ended;musicToggle.setAttribute('aria-pressed',String(playing));$('musicLabel').textContent=playing?'Nhạc: Bật':'Nhạc: Tắt';musicToggle.title=playing?'Tạm dừng nhạc':'Phát nhạc Giáng sinh'}
async function playMusic(){try{await audio.play()}catch{}syncMusic()}
audio.addEventListener('play',syncMusic);audio.addEventListener('pause',syncMusic);audio.addEventListener('error',()=>{syncMusic();musicToggle.title='Không thể phát nhạc trên thiết bị này'});
musicToggle.onclick=()=>{if(audio.paused){wantsMusic=true;savePref('christmas-music',true);playMusic()}else{wantsMusic=false;savePref('christmas-music',false);audio.pause()}};
if(wantsMusic){playMusic();document.addEventListener('click',e=>{if(!musicToggle.contains(e.target)&&wantsMusic&&audio.paused)playMusic()},{once:true})}
syncMusic();
const eyeToggle=$('eyeToggle');
const presentation=$('presentationSlide'),presentationHeading=$('presentationHeading');
let slideActive=false,slidePaused=false,slideIdx=0,slideElapsed=0,slideDuration=0,slideLast=0,slideRaf=0,slideManualScroll=false;
const slideCard=$('slideCard'),slideIndicator=$('swipeIndicator');
const swipeReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let swipeDrag=null,swipeAnimating=false,swipeAnim=null,swipeEpoch=0,swipeVel=0,swipeCur={x:0,y:0,r:0,s:1,o:1};
const wordCount=text=>String(text).trim().split(/\s+/u).filter(Boolean).length;
// Separate reading rates for Vietnamese and English plus time to view the photo.
function readingDuration(wish){return Math.max(12000,Math.ceil(6000+1000*(wordCount(wish[1])/3.8+wordCount(wish[3])/3.3)))}
function renderSlide(index,animateBody=true){
 if(!presentation)return;
 slideIdx=((index%memories.length)+memories.length)%memories.length;const item=memories[slideIdx],wish=wishes[slideIdx];
 $('slideCounter').textContent='KỶ NIỆM '+String(slideIdx+1).padStart(2,'0')+' / '+memories.length;
 $('slideImage').src=item.src;$('slideImage').alt='Kỷ niệm '+(slideIdx+1)+' — '+wish[0];
 $('slideTitleVi').textContent=wish[0];$('slideWishVi').textContent=wish[1];$('slideTitleEn').textContent=wish[2];$('slideWishEn').textContent=wish[3];
 slideElapsed=0;slideDuration=readingDuration(wish);slideManualScroll=false;$('slideScroll').scrollTop=0;
 $('slideProgress').style.transform='scaleX(0)';
 const body=$('slideBody');body.classList.remove('slide-enter');if(animateBody){void body.offsetWidth;body.classList.add('slide-enter')}
 // Preload the next photo for a smooth transition.
 const nextPic=new Image();nextPic.src=memories[(slideIdx+1)%memories.length].src;
}
function scheduleSlide(t){
 slideRaf=0;if(!slideActive)return;
 const dt=slideLast?Math.min(250,t-slideLast):0;slideLast=t;
 if(!slidePaused&&!swipeDrag&&!swipeAnimating&&!document.hidden&&!$('viewer').open){
  slideElapsed+=dt;
  if(slideElapsed>=slideDuration)changeSlide(1);
  const r=Math.min(1,slideElapsed/slideDuration);$('slideProgress').style.transform='scaleX('+r+')';
  const text=$('slideScroll');const overflow=Math.max(0,text.scrollHeight-text.clientHeight);
  if(!slideManualScroll&&overflow>2){const scrollRatio=Math.max(0,Math.min(1,(slideElapsed-2300)/Math.max(1,slideDuration-5200)));text.scrollTop=overflow*scrollRatio}
 }
 slideRaf=requestAnimationFrame(scheduleSlide);
}
function updatePause(){
 const b=$('slidePause');if(!b)return;
 b.textContent=slidePaused?'▶':'Ⅱ';b.setAttribute('aria-pressed',String(slidePaused));b.setAttribute('aria-label',slidePaused?'Tiếp tục trình chiếu':'Tạm dừng trình chiếu');b.title=b.getAttribute('aria-label');
}
function startPresentation(){
 if(!presentation||!presentationHeading)return;
 presentation.hidden=false;presentationHeading.hidden=false;resetSwipe();slideActive=true;slidePaused=false;slideLast=0;updatePause();renderSlide(0);
 if(slideRaf)cancelAnimationFrame(slideRaf);slideRaf=requestAnimationFrame(scheduleSlide);
}
function stopPresentation(){
 slideActive=false;resetSwipe();slideLast=0;if(slideRaf)cancelAnimationFrame(slideRaf);slideRaf=0;
 if(presentation)presentation.hidden=true;if(presentationHeading)presentationHeading.hidden=true;
}
// Swipe cards are custom to the Christmas design; the same transition is used by auto-play.
function clearSwipeStyle(){
 swipeCur={x:0,y:0,r:0,s:1,o:1};
 if(!slideCard)return;slideCard.classList.remove('is-dragging');slideCard.style.removeProperty('transform');slideCard.style.removeProperty('opacity');
 if(slideIndicator){slideIndicator.style.opacity='0';slideIndicator.textContent=''}
}
function resetSwipe(){swipeEpoch++;swipeAnim?.cancel();swipeAnim=null;swipeDrag=null;swipeAnimating=false;clearSwipeStyle()}
const tfStr=c=>'translate3d('+c.x+'px,'+c.y+'px,0) rotate('+c.r+'deg) scale('+c.s+')';
function applyCur(){slideCard.style.transform=tfStr(swipeCur);slideCard.style.opacity=String(swipeCur.o)}
// Mọi trạng thái đều dùng cùng một dạng transform nên trình duyệt nội suy mượt, không xoay/giật lạ.
async function runCardAnimation(to,duration,easing,fadeAt){
 if(!slideCard)return;const from={...swipeCur};
 if(swipeReduced||!slideCard.animate||duration<=0){swipeCur={...to};applyCur();return}
 const frames=[{transform:tfStr(from),opacity:from.o}];
 if(fadeAt!=null)frames.push({transform:tfStr({x:from.x+(to.x-from.x)*fadeAt,y:from.y+(to.y-from.y)*fadeAt,r:from.r+(to.r-from.r)*fadeAt,s:from.s+(to.s-from.s)*fadeAt}),opacity:Math.max(to.o,Math.min(from.o,.9)),offset:fadeAt});
 frames.push({transform:tfStr(to),opacity:to.o});
 const anim=slideCard.animate(frames,{duration,easing,fill:'forwards'});
 swipeAnim=anim;try{await anim.finished}catch{return}
 if(swipeAnim===anim){swipeCur={...to};applyCur();anim.cancel();swipeAnim=null}
}
async function changeSlide(direction){
 if(!slideActive||swipeAnimating)return;
 if(!slideCard){renderSlide(slideIdx+direction);return}
 swipeAnimating=true;swipeDrag=null;slideLast=0;const epoch=++swipeEpoch;
 if(slideIndicator)slideIndicator.style.opacity='0';
 const side=direction>0?-1:1,dist=Math.max(slideCard.offsetWidth*1.3,260);
 // Vuốt nhanh thì bay ra nhanh, tiếp nối đúng vận tốc của tay (không "khựng" lúc thả).
 const fromDrag=Math.abs(swipeCur.x)>4,remain=Math.max(80,dist-Math.abs(swipeCur.x));
 const dur=swipeReduced?0:fromDrag?Math.round(Math.max(170,Math.min(300,remain/Math.max(.9,swipeVel*1.1)))):300;
 const prevPic=memories[((slideIdx+direction)%memories.length+memories.length)%memories.length];
 // Tải sẵn ảnh kế tiếp để thẻ mới hiện ra đã có ảnh.
 const pre=new Image();pre.src=prevPic.src;const decoded=pre.decode?pre.decode().catch(()=>{}):Promise.resolve();
 await runCardAnimation({x:side*dist,y:-8,r:side*11,s:1,o:0},dur,'cubic-bezier(.2,.65,.3,1)',.55);
 if(!slideActive||epoch!==swipeEpoch)return;
 renderSlide(slideIdx+direction,false);
 await Promise.race([decoded,new Promise(r=>setTimeout(r,250))]);
 if(!slideActive||epoch!==swipeEpoch)return;
 swipeCur={x:-side*70,y:10,r:0,s:.94,o:0};applyCur();
 await runCardAnimation({x:0,y:0,r:0,s:1,o:1},swipeReduced?0:380,'cubic-bezier(.18,.82,.25,1)');
 if(epoch===swipeEpoch){clearSwipeStyle();swipeAnimating=false;slideLast=0}
}
async function snapBack(){
 if(!slideCard||!slideActive)return;swipeAnimating=true;const epoch=++swipeEpoch;
 if(slideIndicator)slideIndicator.style.opacity='0';
 await runCardAnimation({x:0,y:0,r:0,s:1,o:1},swipeReduced?0:260,'cubic-bezier(.2,.9,.3,1.15)');
 if(epoch===swipeEpoch){clearSwipeStyle();swipeAnimating=false;slideLast=0}
}
if(slideCard){
 slideCard.addEventListener('pointerdown',e=>{
  if(!slideActive||swipeAnimating||e.target.closest('button')||(e.pointerType==='mouse'&&e.button!==0))return;
  swipeDrag={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),dx:0,moved:false,scrolling:false,fromText:!!e.target.closest('#slideScroll')};
 });
 slideCard.addEventListener('pointermove',e=>{
  const d=swipeDrag;if(!d||d.id!==e.pointerId)return;
  const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.moved&&!d.scrolling){
   if(Math.abs(dy)>9&&Math.abs(dy)>Math.abs(dx)*1.1){d.scrolling=true;if(d.fromText)slideManualScroll=true;return}
   if(Math.abs(dx)>9&&Math.abs(dx)>Math.abs(dy)*1.15){d.moved=true;d.ox=dx;d.oy=dy;slideCard.classList.add('is-dragging');try{slideCard.setPointerCapture(e.pointerId)}catch{}}
  }
  if(!d.moved)return;
  e.preventDefault();
  // Bỏ phần ngưỡng 9px ban đầu để thẻ không "nhảy" một đoạn khi bắt đầu kéo; gom theo từng khung hình.
  const mdx=dx-d.ox,mdy=dy-d.oy;d.dx=mdx;d.lastX=mdx;d.lastY=mdy;
  const now=performance.now();if(d.pt!=null&&now>d.pt)d.v=d.v==null?(mdx-d.px)/(now-d.pt):d.v*.6+.4*((mdx-d.px)/(now-d.pt));d.pt=now;d.px=mdx;
  if(!d.raf)d.raf=requestAnimationFrame(()=>{d.raf=0;if(swipeDrag!==d)return;
   swipeCur={x:Math.round(d.lastX*10)/10,y:Math.round(d.lastY*.16*10)/10,r:Math.round(Math.max(-14,Math.min(14,d.lastX/12))*100)/100,s:1,o:Math.max(.56,1-Math.abs(d.lastX)/700)};applyCur();
   if(slideIndicator){slideIndicator.textContent=d.lastX<0?'TIẾP THEO':'TRƯỚC ĐÓ';slideIndicator.dataset.direction=d.lastX<0?'next':'prev';slideIndicator.style.opacity=String(Math.min(1,Math.abs(d.lastX)/90))}});
 });
function finishSwipe(e,cancelled=false){
  const d=swipeDrag;if(!d||d.id!==e.pointerId)return;swipeDrag=null;if(d.raf){cancelAnimationFrame(d.raf);d.raf=0}
  slideCard.classList.remove('is-dragging');if(!d.moved){clearSwipeStyle();return}
  if(d.lastX!=null){swipeCur={x:d.lastX,y:d.lastY*.16,r:Math.max(-14,Math.min(14,d.lastX/12)),s:1,o:Math.max(.56,1-Math.abs(d.lastX)/700)};applyCur()}
  const threshold=Math.max(60,Math.min(100,slideCard.offsetWidth*.2)),speed=Math.abs(d.dx)/Math.max(1,performance.now()-d.t);
  swipeVel=Math.abs(d.v||speed);
  if(!cancelled&&(Math.abs(d.dx)>threshold||(Math.abs(d.dx)>30&&speed>.45)))changeSlide(d.dx<0?1:-1);
  else snapBack();
 }
 slideCard.addEventListener('pointerup',e=>finishSwipe(e));
 slideCard.addEventListener('pointercancel',e=>finishSwipe(e,true));
 slideCard.addEventListener('lostpointercapture',e=>finishSwipe(e,true));
 window.addEventListener('pointerup',e=>finishSwipe(e));
 window.addEventListener('pointercancel',e=>finishSwipe(e,true));
 slideCard.addEventListener('dragstart',e=>e.preventDefault());
}
if(presentation)presentation.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();changeSlide(e.key==='ArrowRight'?1:-1)}
});
if($('slidePrev'))$('slidePrev').onclick=()=>changeSlide(-1);
if($('slideNext'))$('slideNext').onclick=()=>changeSlide(1);
if($('slidePause'))$('slidePause').onclick=()=>{slidePaused=!slidePaused;slideLast=0;updatePause()};
if($('slideScroll'))$('slideScroll').addEventListener('wheel',()=>{slideManualScroll=true},{passive:true});
function setCleanView(on){
 document.body.classList.toggle('clean-view',on);eyeToggle.setAttribute('aria-pressed',String(on));eyeToggle.setAttribute('aria-label',on?'Thoát trình chiếu':'Trình chiếu tự động');eyeToggle.title=on?'Hiện giao diện':'Trình chiếu tự động';$('eyeIcon').textContent=on?'✕':'▶';$('eyeLabel').textContent=on?'Thoát trình chiếu':'Trình chiếu';
 if(on)startPresentation();else stopPresentation();
}
eyeToggle.onclick=()=>setCleanView(!document.body.classList.contains('clean-view'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('viewer').open&&document.body.classList.contains('clean-view'))setCleanView(false)});
setCleanView(false);
// Snow is on by default, with flakes already scattered across the viewport.
const snowCount=matchMedia('(max-width: 760px)').matches?58:85;
for(let i=0;i<snowCount;i++){const e=document.createElement('i');e.className='flake';const size=1.8+Math.random()*4.8,dur=9+Math.random()*15;e.style.cssText='left:'+Math.random()*100+'%;--size:'+size+'px;--o:'+(0.35+Math.random()*.6)+';--duration:'+dur+'s;--d:'+(-Math.random()*dur)+'s;--drift:'+(-85+Math.random()*170)+'px;--blur:'+(size>5?'.55':'0')+'px';$('snow').append(e)}
update();
