// Remove obsolete gift elements if a browser retained an earlier HTML version.
document.querySelectorAll('#giftStill,#giftCanvas,.gift-boxes,.gift-spin-canvas,img[src*="gift-boxes.webp"]').forEach(el=>el.remove());
const wishes=[
["Bình an","Chúc bạn một mùa Giáng sinh thật bình yên, nơi mọi lo lắng đều dịu lại và trái tim luôn được sưởi ấm."],
["Nụ cười","Mong nụ cười trong những bức ảnh sẽ luôn hiện diện trong cuộc sống, dù hôm nay có là ngày như thế nào."],
["Điều kỳ diệu","Chúc bạn gặp được những điều kỳ diệu rất đỗi giản dị: một tin nhắn bất ngờ, một cái ôm và một ngày thật đẹp."],
["Hạnh phúc","Mong bạn luôn có đủ niềm vui để mỉm cười, đủ yêu thương để hạnh phúc và đủ hy vọng để bước tiếp."],
["Ước mơ","Chúc những ước mơ bạn đang ấp ủ sẽ từng chút một trở thành hiện thực. Hãy luôn tin vào bản thân nhé."],
["Ấm áp","Giữa những ngày se lạnh, mong bạn luôn tìm được một nơi ấm áp để trở về và những người thật lòng để sẻ chia."],
["May mắn","Mong mùa lễ hội này mang đến thật nhiều may mắn, những cơ hội mới và những bất ngờ dễ thương."],
["Tình bạn","Chúc những tình bạn đẹp luôn bền lâu, để dù thời gian có trôi qua, ta vẫn có thật nhiều chuyện để kể."],
["Can đảm","Chúc bạn luôn đủ can đảm để thử điều mới, đủ kiên nhẫn trước khó khăn và đủ dịu dàng với chính mình."],
["Khoảnh khắc","Mong mỗi ngày đều có một khoảnh khắc xinh đẹp để bạn cất giữ, như bức ảnh nhỏ trên cây thông này."],
["Yêu thương","Chúc bạn được yêu thương theo cách bạn xứng đáng, được lắng nghe và được là chính mình."],
["Sức khỏe","Mong bạn luôn khỏe mạnh, ăn ngon, ngủ yên và thức dậy với trái tim nhẹ nhõm mỗi sáng."],
["Khởi đầu mới","Chúc năm mới mở ra thật nhiều cơ hội, những chuyến đi đáng nhớ và hành trình đầy màu sắc."],
["Niềm tin","Mong dù có những lúc mọi thứ không như ý, bạn vẫn giữ được niềm tin rằng những điều tốt đẹp đang ở phía trước."],
["Kỷ niệm","Chúc chúng ta có thêm thật nhiều kỷ niệm đẹp, để mỗi mùa Giáng sinh nhìn lại đều thấy lòng mình ấm áp."],
["Món quà thời gian","Những khoảnh khắc chuyển động rồi sẽ thành ký ức. Chúc bạn luôn có thời gian cho những điều mình yêu."],
["Giáng sinh an lành","Merry Christmas! Mong mọi điều dịu dàng nhất sẽ đến với bạn, hôm nay và trong suốt năm mới."]
];
const $=id=>document.getElementById(id);
let opened=new Set();try{opened=new Set(JSON.parse(localStorage.getItem('christmas-memories-v1')||'[]').filter(n=>Number.isInteger(n)&&n>=0&&n<memories.length))}catch{}
let active=0,lastFocus=null;
const coords=[[50,19,-7],[43,30,8],[59,30,-6],[34,42,-9],[50,42,5],[66,42,-6],[27,54,7],[42,54,-5],[58,54,8],[73,54,-8],[17,68,-7],[33,68,5],[50,68,-6],[67,68,7],[83,68,-5]];
const photoButtons=memories.map((m,i)=>{
 const button=document.createElement('button');button.type='button';button.className='ornament';button.dataset.index=i;button.setAttribute('aria-label','Mở ảnh '+(i+1)+': '+wishes[i][0]);
 const [x,y,r]=coords[i];button.style.cssText='--x:'+x+'%;--y:'+y+'%;--r:'+r+'deg';
 const img=document.createElement('img');img.src=m.thumb;img.alt='';button.append(img);$('ornaments').append(button);button.addEventListener('click',e=>{if(!window.treeWasDragged)openMemory(i)});return button;
});
function update(){photoButtons.forEach(b=>b.classList.toggle('opened',opened.has(+b.dataset.index)))}
function openMemory(i){active=(i+memories.length)%memories.length;const m=memories[active];opened.add(active);try{localStorage.setItem('christmas-memories-v1',JSON.stringify([...opened]))}catch{}update();$('media').replaceChildren();const media=document.createElement(m.type==='video'?'video':'img');media.src=m.src;media.alt='Kỷ niệm '+(active+1);$('media').append(media);$('wishTitle').textContent=wishes[active][0];$('wishText').textContent=wishes[active][1];$('position').textContent=(m.type==='video'?'VIDEO':'KỶ NIỆM')+' '+String(active+1).padStart(2,'0');$('navCounter').textContent=(active+1)+' / '+memories.length;if(!$('viewer').open){lastFocus=document.activeElement;$('viewer').showModal();$('close').focus()}}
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
function setCleanView(on){document.body.classList.toggle('clean-view',on);eyeToggle.setAttribute('aria-pressed',String(on));eyeToggle.setAttribute('aria-label',on?'Hiện giao diện':'Ẩn giao diện');eyeToggle.title=on?'Hiện giao diện':'Ẩn giao diện'}
eyeToggle.onclick=()=>setCleanView(!document.body.classList.contains('clean-view'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('viewer').open&&document.body.classList.contains('clean-view'))setCleanView(false)});
setCleanView(false);
// Snow is on by default, with flakes already scattered across the viewport.
const snowCount=matchMedia('(max-width: 760px)').matches?58:85;
for(let i=0;i<snowCount;i++){const e=document.createElement('i');e.className='flake';const size=1.8+Math.random()*4.8,dur=9+Math.random()*15;e.style.cssText='left:'+Math.random()*100+'%;--size:'+size+'px;--o:'+(0.35+Math.random()*.6)+';--duration:'+dur+'s;--d:'+(-Math.random()*dur)+'s;--drift:'+(-85+Math.random()*170)+'px;--blur:'+(size>5?'.55':'0')+'px';$('snow').append(e)}
update();
