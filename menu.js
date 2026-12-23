// Gom các nút điều khiển vào một nút nơ hồng (menu thu gọn). Bấm để mở/đóng.
// Khi mở hộp quà xong: cây thông tự quay. Lần đầu mở menu có chỉ dẫn bấm "Trình chiếu".
(function(){
  const $=id=>document.getElementById(id);
  const tc=document.querySelector('.tree-controls'),ac=document.querySelector('.ambience-controls'),eye=$('eyeToggle');
  if(!tc||!ac||!eye)return;
  const dock=document.createElement('div');dock.id='menuDock';
  dock.innerHTML='<div id="menuPanel" role="group" aria-label="Điều khiển"><div id="menuRowTree"></div><div id="slideshowTip" role="note" hidden>Bấm vào <b>Trình chiếu</b> để xem lời chúc ✨<i aria-hidden="true"></i></div><div id="menuRowAmb"></div></div>'+
   '<button id="menuFab" type="button" aria-expanded="false" aria-controls="menuPanel" aria-label="Mở menu"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 33C24 20 10 14 7 22c-3 9 5 19 25 11Z" fill="#f4739f" stroke="#c93a6e" stroke-width="2.6" stroke-linejoin="round"/><path d="M32 33C40 20 54 14 57 22c3 9-5 19-25 11Z" fill="#f4739f" stroke="#c93a6e" stroke-width="2.6" stroke-linejoin="round"/><path d="M32 34c-8 2-14 8-12 15 5 1 10-4 12-15Zm0 0c8 2 14 8 12 15-5 1-10-4-12-15Z" fill="#ff9ec0" stroke="#c93a6e" stroke-width="2.4" stroke-linejoin="round"/><circle cx="32" cy="33" r="6.5" fill="#ffb3cd" stroke="#c93a6e" stroke-width="2.6"/><path d="M15 23c2-3 6-3 9 0M49 23c-2-3-6-3-9 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></svg></button>';
  const fabTip=document.createElement('div');fabTip.id='fabTip';fabTip.setAttribute('role','note');fabTip.hidden=true;
  fabTip.innerHTML='Bấm vào chiếc nơ để xem phần trình chiếu siêu cuti<i aria-hidden="true"></i>';dock.appendChild(fabTip);
  const main=document.querySelector('main')||document.body;main.appendChild(dock);
  $('menuRowTree').appendChild(tc);$('menuRowAmb').appendChild(ac);
  const fab=$('menuFab'),tip=$('slideshowTip'),body=document.body;
  let tipDone=false,everOpened=false;
  function placeTip(){ // mũi tên chỉ đúng vào nút Trình chiếu
    const r=eye.getBoundingClientRect(),p=tip.getBoundingClientRect();
    tip.style.setProperty('--ax',Math.max(18,Math.min(p.width-18,r.left+r.width/2-p.left))+'px')}
  function setOpen(on){
    body.classList.toggle('menu-open',on);fab.setAttribute('aria-expanded',String(on));fab.setAttribute('aria-label',on?'Đóng menu':'Mở menu');
    if(on&&!everOpened){everOpened=true;fab.classList.remove('attn');fabTip.hidden=true}
    if(on&&!tipDone){tip.hidden=false;eye.classList.add('guide');requestAnimationFrame(()=>requestAnimationFrame(placeTip))}
  }
  function finishTip(){tipDone=true;tip.hidden=true;eye.classList.remove('guide')}
  fab.addEventListener('click',e=>{e.stopPropagation();setOpen(!body.classList.contains('menu-open'))});
  eye.addEventListener('click',()=>{finishTip();setOpen(false)},true);
  document.addEventListener('click',e=>{if(body.classList.contains('menu-open')&&!dock.contains(e.target))setOpen(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&body.classList.contains('menu-open')){setOpen(false);fab.focus({preventScroll:true})}});
  addEventListener('resize',()=>{if(!tip.hidden)placeTip()});
  // Mở hộp quà xong -> cây thông tự quay, nơ hồng nhấp nhẹ để gọi chú ý
  document.addEventListener('gift-opened',()=>{
    const sp=$('spin');if(sp&&sp.getAttribute('aria-pressed')!=='true')sp.click();
    if(!everOpened)setTimeout(()=>{if(!everOpened){fab.classList.add('attn');fabTip.hidden=false}},900);
  });
  // Nếu không có màn hình hộp quà thì vẫn quay ngay
  if(!$('giftIntro')){const sp=$('spin');if(sp&&sp.getAttribute('aria-pressed')!=='true')sp.click();fab.classList.add('attn');fabTip.hidden=false}
})();
