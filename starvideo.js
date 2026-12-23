// Bấm vào ngôi sao trên đỉnh cây -> phát video. Không có gợi ý/nhãn nào trên giao diện.
(function(){
  const star=document.getElementById('star');if(!star)return;
  const SRC='assets/star-video.mp4?v=2';
  let modal=null,video=null,resumeMusic=false,lastFocus=null;
  function build(){
    modal=document.createElement('div');modal.id='starVideoModal';modal.hidden=true;modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Video');
    modal.innerHTML='<video playsinline controls controlsList="nodownload noremoteplayback" disablepictureinpicture preload="none"></video><button type="button" class="sv-close" aria-label="Đóng">✕</button>';
    document.body.appendChild(modal);video=modal.querySelector('video');
    modal.querySelector('.sv-close').addEventListener('click',()=>{close();document.dispatchEvent(new Event('star-video-x'))});
    modal.addEventListener('click',e=>{if(e.target===modal)close()});
    video.addEventListener('ended',()=>{video.currentTime=0});
  }
  function music(){return document.getElementById('christmasMusic')}
  function open(){
    if(!modal)build();
    lastFocus=document.activeElement;
    if(!video.getAttribute('src'))video.src=SRC;
    modal.hidden=false;document.documentElement.classList.add('sv-open');
    requestAnimationFrame(()=>modal.classList.add('show'));
    const au=music();resumeMusic=!!au&&!au.paused;if(resumeMusic)au.pause();
    const p=video.play();if(p&&p.catch)p.catch(()=>{});
  }
  function close(){
    if(!modal||modal.hidden)return;
    video.pause();modal.classList.remove('show');document.documentElement.classList.remove('sv-open');
    setTimeout(()=>{modal.hidden=true},260);
    const au=music();if(resumeMusic&&au&&au.paused){au.play().catch(()=>{})}resumeMusic=false;
    if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(e){}
  }
  star.addEventListener('click',e=>{if(window.treeWasDragged)return;e.stopPropagation();open();document.dispatchEvent(new Event('star-video-open'))});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal&&!modal.hidden){e.stopPropagation();close()}},true);
})();
