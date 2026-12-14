(() => {
 "use strict";
 const stage=document.getElementById('tree'),canvas=document.getElementById('treeCanvas'),fallback=document.getElementById('fallbackTree'),loading=document.getElementById('loading'),star=document.getElementById('star'),spin=document.getElementById('spin');
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'low-power'});
 let angle=0,targetAngle=0,auto=false,ready=false,drag=null,last=0,raf=0,dirty=true,mode="webgl";
 // Measured attachment points on the actual foliage, not a generic cone.
 const hooks=[{y:1.92,r:.111,a:0},{y:1.92,r:.066,a:3.14159},{y:1.57,r:.209,a:-.4},{y:1.57,r:.159,a:1.6944},{y:1.57,r:.195,a:3.78879},{y:1.23,r:.362,a:-.8},{y:1.23,r:.376,a:1.2944},{y:1.23,r:.297,a:3.38879},{y:.89,r:.458,a:.2},{y:.89,r:.529,a:2.2944},{y:.89,r:.390,a:4.38879},{y:.54,r:.503,a:-.6},{y:.54,r:.578,a:.9708},{y:.54,r:.395,a:2.54159},{y:.54,r:.606,a:4.11239}];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let W=0,H=0,scale=1;
 function place(){
  const w=stage.clientWidth,h=stage.clientHeight;W=w;H=h;scale=h/2.55;
  for(let i=0;i<photoButtons.length;i++){
   const {y,r,a}=hooks[i],phi=a+angle,z=Math.cos(phi)*r,x=Math.sin(phi)*r,b=photoButtons[i],front=Math.cos(phi);
   // A card faces the visitor, never rotates edge-on or appears on the far side.
   const f=Math.max(0,Math.min(1,(front-.18)/.38));
   const visible=f>.005;
   b.hidden=!visible;b.tabIndex=f>.3?0:-1;b.style.pointerEvents=f>.3?'auto':'none';
   if(!visible)continue;
   b.classList.add('anchored');
   b.style.setProperty('--px',(w/2+x*scale).toFixed(2)+'px');
   b.style.setProperty('--py',(h/2-(y-1.11-z*.065)*scale+8).toFixed(2)+'px');
   b.style.setProperty('--r',((i%3-1)*3)+'deg');
   b.style.setProperty('--s',(.89+Math.max(front,0)*.11).toFixed(3));
   b.style.opacity=f.toFixed(3);
   b.style.zIndex=String(10+Math.round((z+1)*15));
  }
  star.style.top=(h/2-(2.20-1.11)*scale)/h*100+'%';star.style.transform='translate(-50%,-50%)';
 }
 function request(){dirty=true;if(!raf)raf=requestAnimationFrame(frame)}
 function frame(t){
  raf=0;const dt=last?Math.min(t-last,50):16;last=t;
  if(auto&&!drag&&!document.getElementById('viewer').open){targetAngle+=dt*.00040;dirty=true}
  const delta=targetAngle-angle;
  if(Math.abs(delta)>.0001){angle+=delta*(reduce?1:1-Math.exp(-dt/46));if(Math.abs(targetAngle-angle)<.0001)angle=targetAngle;dirty=true}
  if(dirty){dirty=false;if(ready){if(mode==="webgl"){draw();drawBulbGlows()}else showSprite();place()}}
  if(auto||Math.abs(targetAngle-angle)>.0001)raf=requestAnimationFrame(frame);else last=0;
 }
 function rotateBy(d){targetAngle+=d;request()}
 function setAuto(value){auto=value;spin.setAttribute('aria-pressed',String(value));spin.textContent=value?'Ⅱ Dừng xoay':'⟳ Xoay 360°';last=0;request()}
 spin.onclick=()=>setAuto(!auto);
 document.getElementById('turnLeft').onclick=()=>{setAuto(false);rotateBy(-Math.PI/5)};
 document.getElementById('turnRight').onclick=()=>{setAuto(false);rotateBy(Math.PI/5)};
 stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setAuto(false);rotateBy((e.key==='ArrowLeft'?-1:1)*Math.PI/8)}});
 stage.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;window.treeWasDragged=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,angle:targetAngle,moved:false}});
 stage.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)){drag.moved=true;window.treeWasDragged=true;setAuto(false);stage.setPointerCapture(e.pointerId)}if(drag.moved){targetAngle=drag.angle+dx*.010;request()}});
 function end(e){if(drag?.id===e.pointerId){drag=null;setTimeout(()=>{window.treeWasDragged=false},60)}}
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);stage.addEventListener('lostpointercapture',end);
 new ResizeObserver(request).observe(stage);
 const FRAME_COUNT=64,spriteImages=[],spriteCanvas=document.createElement('canvas');
 let spriteCtx=null;let lastBlend=-999;
 function showSprite(){
  const k=((angle/(2*Math.PI)*FRAME_COUNT)%FRAME_COUNT+FRAME_COUNT)%FRAME_COUNT,lo=Math.floor(k),hi=(lo+1)%FRAME_COUNT,frac=k-lo;
  if(Math.abs(k-lastBlend)<.015)return;
  let a=spriteImages[lo],b=spriteImages[hi];
  const loaded=im=>im?.complete&&im.naturalWidth;
  if(!loaded(a)||!loaded(b)){
   let best=Infinity;
   for(let j=0;j<FRAME_COUNT;j++)if(loaded(spriteImages[j])){let d=Math.min(Math.abs(k-j),FRAME_COUNT-Math.abs(k-j));if(d<best){best=d;a=spriteImages[j]}}
   if(!loaded(a))return;b=a;
  }
  lastBlend=k;const ctx=spriteCtx,sw=spriteCanvas.width,sh=spriteCanvas.height;
  ctx.clearRect(0,0,sw,sh);
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=a===b?1:1-frac;ctx.drawImage(a,0,0,sw,sh);
  if(a!==b){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=frac;ctx.drawImage(b,0,0,sw,sh)}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 }
 function startSprites(){
  mode='sprites';document.getElementById('bulbGlow').style.display='none';canvas.style.display='none';fallback.style.display='';loading.textContent='Đang thắp sáng cây thông…';loading.hidden=false;
  spriteCanvas.width=400;spriteCanvas.height=506;spriteCanvas.className='sprite-canvas';spriteCanvas.setAttribute('aria-hidden','true');spriteCtx=spriteCanvas.getContext('2d',{alpha:true});if(!spriteCtx)return;
  if(!spriteCanvas.isConnected)stage.insertBefore(spriteCanvas,document.getElementById('star'));
  const order=[...Array.from({length:16},(_,i)=>i*4),...Array.from({length:64},(_,i)=>i).filter(i=>i%4!==0)];
  let index=0;
  function loadNext(){if(index>=order.length)return;const i=order[index++],im=new Image();spriteImages[i]=im;
   im.onload=()=>{if(i===0){fallback.style.display='none';ready=true;loading.hidden=true}lastBlend=-999;if(ready)request();loadNext()};
   im.onerror=loadNext;im.src='assets/turntable/tree-'+String(i).padStart(2,'0')+'.webp?v=lights';
  }
  for(let i=0;i<6;i++)loadNext();
 }
 if(!gl){startSprites();return}
 const vert='attribute vec3 aPos;attribute vec3 aNormal;attribute vec2 aUV;uniform float uAngle;uniform vec2 uScale;uniform float uPacked;varying vec2 vUV;varying vec3 vN;varying vec3 vPos;void main(){vec3 p=aPos*uPacked;float c=cos(uAngle),s=sin(uAngle);vec3 r=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);vN=vec3(c*aNormal.x+s*aNormal.z,aNormal.y,-s*aNormal.x+c*aNormal.z);vPos=r;vUV=aUV;gl_Position=vec4(r.x*uScale.x,(r.y-1.11-r.z*.065)*uScale.y,-r.z*.72,1.0);}';
 const frag='precision mediump float;uniform sampler2D uTexture;uniform vec3 uColor;uniform float uTex;uniform float uShine;varying vec2 vUV;varying vec3 vN;varying vec3 vPos;void main(){vec4 t=texture2D(uTexture,vUV);if(uTex>.5&&t.a<.38)discard;vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 l=normalize(vec3(-.6,.85,1.0));float light=.65+.48*max(dot(n,l),0.)+.18*max(dot(n,normalize(vec3(.8,.2,-.6))),0.);vec3 col=mix(uColor,t.rgb*uColor,uTex);float spec=pow(max(dot(reflect(-l,n),vec3(0.,0.,1.)),0.),20.)*uShine;gl_FragColor=vec4(col*light+vec3(spec)+uShine*.07,1.);}';
 function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
 const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vert));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,frag));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 const loc={};for(const k of ['aPos','aNormal','aUV'])loc[k]=gl.getAttribLocation(program,k);for(const k of ['uAngle','uScale','uPacked','uTexture','uColor','uTex','uShine'])loc[k]=gl.getUniformLocation(program,k);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
 const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 function loadTexture(){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);ok()};im.onerror=no;im.src='assets/foliage.webp'})}
 async function loadMesh(url,color,tex=0){const r=await fetch(url);if(!r.ok)throw Error('Không tải được mô hình');const data=new Int16Array(await r.arrayBuffer());if(data.length%8)throw Error('Invalid mesh');return buffer(data,color,tex,0,true)}
 function buffer(data,color,tex,shine,packed=false){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);return {b,count:data.length/8,color,tex,shine,packed}}
 // Decorative baubles follow the same 3D rotation as the original model.
 function sphere(rows,cols,x,y,z,r,list){const pt=(i,j)=>{const a=i/rows*Math.PI,b=j/cols*2*Math.PI;const n=[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)];return [x+n[0]*r,y+n[1]*r,z+n[2]*r,...n,0,0]};for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){list.push(...pt(i,j),...pt(i+1,j),...pt(i,j+1),...pt(i,j+1),...pt(i+1,j),...pt(i+1,j+1))}}
 const red=[],gold=[],lights=[],wood=[],bulbPositions=[];
 for(let i=0;i<42;i++){let y=.27+i/41*1.62,a=i*2.39996,r=.77*(1-y/2.24)+.07;let x=Math.sin(a)*r,z=Math.cos(a)*r;const size=.031+(i%4)*.005;sphere(8,12,x,y,z,size,i%2?red:gold);bulbPositions.push({a,y,r,size,type:i%2?"red":"gold"})}
 for(let i=0;i<85;i++){let y=.28+i/84*1.75,a=i*2.39996+.8,r=.78*(1-y/2.26)+.085;sphere(5,7,Math.sin(a)*r,y,Math.cos(a)*r,.012,lights);bulbPositions.push({a,y,r,size:.012,type:"light"})}
 function cube(x,y,z,wx,hy,dz,list){let p=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];for(let [ids,n] of [[[0,1,2,3],[0,0,-1]],[[4,7,6,5],[0,0,1]],[[0,4,5,1],[0,-1,0]],[[3,2,6,7],[0,1,0]],[[0,3,7,4],[-1,0,0]],[[1,5,6,2],[1,0,0]]])for(let i of [0,1,2,0,2,3]){let v=p[ids[i]];list.push(x+v[0]*wx,y+v[1]*hy,z+v[2]*dz,...n,0,0)}}
 cube(0,.025,0,.27,.025,.055,wood);cube(0,.025,0,.055,.025,.27,wood);
 let meshes=[];
 // Draw soft glow at the actual spherical decoration locations in the same projection.
 const glowCanvas=document.getElementById('bulbGlow'),glowContext=glowCanvas.getContext('2d',{alpha:true});
 function drawBulbGlows(){
  if(!glowContext)return;const W=stage.clientWidth,H=stage.clientHeight,pixel=Math.min(devicePixelRatio||1,1.6),k=H/2.55;
  const cw=Math.round(W*pixel),ch=Math.round(H*pixel);if(glowCanvas.width!==cw||glowCanvas.height!==ch){glowCanvas.width=cw;glowCanvas.height=ch}
  glowCanvas.style.display='block';glowContext.setTransform(pixel,0,0,pixel,0,0);glowContext.clearRect(0,0,W,H);glowContext.globalCompositeOperation='lighter';
  for(const b of bulbPositions){
   const phi=b.a+angle,front=Math.cos(phi);if(front<.03)continue;
   const x=W/2+Math.sin(phi)*b.r*k,z=front*b.r,y=H/2-(b.y-1.11-z*.065)*k;
   const radius=Math.max(3.5,b.size*k*(b.type==="light"?4.6:2.9));
   const opacity=Math.min(1,front/.24);const colors=b.type==="red"?['255,178,104','255,67,30']:b.type==="gold"?['255,248,179','255,190,60']:['255,255,225','255,205,94'];
   const g=glowContext.createRadialGradient(x,y,0,x,y,radius);
   g.addColorStop(0,'rgba('+colors[0]+','+(b.type==="light"?.94:.65)*opacity+')');
   g.addColorStop(.24,'rgba('+colors[0]+','+.48*opacity+')');
   g.addColorStop(.55,'rgba('+colors[1]+','+.19*opacity+')');
   g.addColorStop(1,'rgba('+colors[1]+',0)');
   glowContext.fillStyle=g;glowContext.fillRect(x-radius,y-radius,radius*2,radius*2)
  }
  glowContext.globalCompositeOperation='source-over';
 }
 function draw(){
  const w=stage.clientWidth,h=stage.clientHeight,dpr=Math.min(devicePixelRatio||1,1.6);
  const cw=Math.round(w*dpr),ch=Math.round(h*dpr);if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
  gl.viewport(0,0,cw,ch);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.uniform1f(loc.uAngle,angle);gl.uniform2f(loc.uScale,(2/2.55)*h/w,2/2.55);gl.bindTexture(gl.TEXTURE_2D,texture);
  for(const m of meshes){gl.bindBuffer(gl.ARRAY_BUFFER,m.b);const bytes=m.packed?2:4,type=m.packed?gl.SHORT:gl.FLOAT;gl.enableVertexAttribArray(loc.aPos);gl.vertexAttribPointer(loc.aPos,3,type,false,8*bytes,0);gl.enableVertexAttribArray(loc.aNormal);gl.vertexAttribPointer(loc.aNormal,3,type,m.packed,8*bytes,3*bytes);gl.enableVertexAttribArray(loc.aUV);gl.vertexAttribPointer(loc.aUV,2,type,m.packed,8*bytes,6*bytes);gl.uniform1f(loc.uPacked,m.packed?.0001:1);gl.uniform3fv(loc.uColor,m.color);gl.uniform1f(loc.uTex,m.tex);gl.uniform1f(loc.uShine,m.shine);gl.drawArrays(gl.TRIANGLES,0,m.count)}
 }
 Promise.all([loadMesh('assets/trunk.bin',[.20,.10,.035]),loadMesh('assets/leaves.bin',[.80,1.21,.79],1),loadTexture()]).then(([trunk,leaves])=>{meshes=[trunk,leaves,buffer(new Float32Array(wood),[.35,.17,.065],0,0),buffer(new Float32Array(red),[.91,.075,.04],0,.82),buffer(new Float32Array(gold),[.90,.65,.20],0,.9),buffer(new Float32Array(lights),[1.,.88,.45],0,1.7)];ready=true;fallback.style.display='none';loading.hidden=true;request()}).catch(e=>{console.error(e);startSprites();});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;setAuto(false);startSprites()});
})();
