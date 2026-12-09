(()=>{'use strict';const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],pad=n=>String(n).padStart(2,'0'),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const specs=[['開場','#cinema-opening'],['短劇片段','#ep-video'],['中國AI短劇介紹','#ep2'],['訪談評論','#ep1'],['時間的三種分類','#ep-traits'],['視覺說服與觀看習慣','#ep-visual'],['AI短劇的生產與產業衝擊','#ep-data'],['短劇封面與題材','#ep3'],['生產過程','#process'],['創作生態與挑戰','#ecosystem'],['款項與付費','#ep4'],['仿冒平台與風險','#fraud'],['結尾','#ep13'],['參考資料','#ep14']];
const lock=document.createElement('div');lock.id='locked-episode';lock.className='lock-screen';lock.innerHTML='<h3>需解鎖</h3><p>當下一集需要付出代價。</p><button type="button">繼續閱讀（免費）</button>';$('#fraud').before(lock);lock.querySelector('button').onclick=()=>$('#fraud').scrollIntoView({behavior:'smooth'});specs[11][1]='#locked-episode';const nodes=specs.map(x=>$(x[1])),rail=$('#rail-list'),menu=$('#episodes'),shell=$('.report-shell');nodes.forEach(x=>x.classList.add('episode-anchor'));
function entry(name,i){const a=document.createElement('a');a.className='rail-entry';a.href=specs[i][1];const b=document.createElement('b'),t=document.createElement('span');b.textContent=pad(i+1);t.textContent=name;a.append(b,t);return a}specs.forEach(([n],i)=>{rail.append(entry(n,i));menu.append(entry(n,i))});$('#menu').onclick=()=>{menu.hidden=!menu.hidden;$('#menu').setAttribute('aria-expanded',String(!menu.hidden))};menu.addEventListener('click',e=>{if(e.target.closest('a')){menu.hidden=true;$('#menu').setAttribute('aria-expanded','false')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.hidden=true;$('#menu').setAttribute('aria-expanded','false')}});
const cl=$('#rail-comment-list');all('.interview-copy').forEach(x=>{const d=document.createElement('div');d.className='rail-comment';d.textContent=x.querySelector('h3').textContent;const q=document.createElement('small');q.textContent=x.querySelector('p').textContent;d.append(q);cl.append(d)});function tab(c){rail.hidden=c;cl.hidden=!c;$('#rail-comments').classList.toggle('selected',c);$('#rail-episodes').classList.toggle('selected',!c)}$('#rail-episodes').onclick=()=>tab(false);$('#rail-comments').onclick=()=>tab(true);
const paths=Array.from({length:100},(_,i)=>`cover/${String(i+1).padStart(3,'0')}.jpg`);const root=$('#opening-covers');for(let j=0;j<5;j++){const col=document.createElement('div');col.className='cover-stream';col.style.setProperty('--duration',`${37+j*6}s`);let group=paths.filter((_,i)=>i%5===j);for(let k=0;k<2;k++){const block=document.createElement('div');block.className='cover-stream-group';group.forEach(src=>{const im=new Image();im.src=src;im.alt='';im.decoding='async';block.append(im)});col.append(block)}root.append(col)}
const frame=$('.cinema-frame'),zoom=$('#cover-zoom'),video=$('#feature-video'),play=$('#video-play'),status=$('#video-status');let picked=null,origin=null;
function pick(){const f=frame.getBoundingClientRect();const visible=all('#opening-covers img').filter(im=>{const r=im.getBoundingClientRect();return r.top>=f.top+8&&r.bottom<=f.bottom-8&&r.left>=f.left&&r.right<=f.right&&r.width>0});picked=visible[Math.floor(Math.random()*visible.length)]||all('#opening-covers img')[0];const r=picked.getBoundingClientRect();origin={x:r.left-f.left,y:r.top-f.top,w:r.width,h:r.height};}
// 將影片上傳為 project/video/intro.mp4，或修改下方路徑。只在點擊時載入。
const VIDEO_SRC='video/intro.mp4';play.onclick=async()=>{status.textContent='';video.hidden=false;play.hidden=true;if(!video.getAttribute('src'))video.src=VIDEO_SRC;try{await video.play()}catch(e){video.hidden=true;play.hidden=false;status.textContent='影片尚未上傳或目前無法播放。'}};video.addEventListener('error',()=>{video.hidden=true;play.hidden=false;status.textContent='影片尚未上傳或目前無法播放。'});video.addEventListener('ended',()=>{status.textContent='播放完畢，向下滑動閱讀報導。'});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}}),{threshold:.22});all('.chat-message').forEach(e=>observer.observe(e));
let active=-1,queued=false;const header=$('.top');function update(){queued=false;const hide=scrollY<24&&!header.matches(':focus-within');header.classList.toggle('intro-hidden',hide);header.inert=hide;document.body.classList.toggle('at-opening-top',hide);if(hide){menu.hidden=true;$('#menu').setAttribute('aria-expanded','false')} const h=innerHeight,r=$('#cinema-opening').getBoundingClientRect(),f=clamp(-r.top/Math.max(1,r.height-h+108));const z=clamp((f-.34)/.52);const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('paused');frame.style.setProperty('--title-opacity',1-clamp(z*2));frame.style.setProperty('--shade',1-z*.7);if(z>0&&!reduced){if(!picked)pick();const w=frame.clientWidth,hf=frame.clientHeight,e=z*z*(3-2*z),tw=Math.min(w*.92,hf*.94*16/9),th=tw*9/16;Object.assign(zoom.style,{display:'block',left:`${origin.x+( (w-tw)/2-origin.x)*e}px`,top:`${origin.y+((hf-th)/2-origin.y)*e}px`,width:`${origin.w+(tw-origin.w)*e}px`,height:`${origin.h+(th-origin.h)*e}px`});root.style.opacity=String(.65*(1-e*.8))}else{zoom.style.display='none';root.style.opacity='';if(z===0){picked=null;origin=null}}let i=0;nodes.forEach((n,j)=>{if(n.getBoundingClientRect().top<h*.38)i=j});const transition=all('.episode-transition').find(t=>{const r=t.getBoundingClientRect();return r.top<h*.62&&r.bottom>h*.26});if(transition)i=Number(transition.dataset.target)-1;const near=nodes.findIndex((n,j)=>[12,13].includes(j)&&n.getBoundingClientRect().top<h*.72&&n.getBoundingClientRect().top>h*.30);if(!transition&&near>=0)i=near;const full=!transition&&near<0;shell.classList.toggle('full',full);$('#current').textContent=pad(i+1);$('#player-label').textContent=`EP ${pad(i+1)}　${specs[i][0]}`;$('#prev').href=specs[Math.max(0,i-1)][1];$('#next-ep').href=specs[Math.min(13,i+1)][1];$('#rail-current').textContent=`EP ${pad(i+1)} / 14`;$('#rail-fill').style.width=(i+1)/14*100+'%';const total=document.documentElement.scrollHeight-h;$('#progress').style.width=(total?scrollY/total*100:0)+'%';const nr=nodes[i].getBoundingClientRect();$('#player-progress').style.width=clamp((h*.38-nr.top)/Math.max(1,nr.height))*100+'%';if(i!==active){active=i;[rail,menu].forEach(root=>[...root.children].forEach((a,j)=>{a.classList.toggle('active',j===i);if(j===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}));const a=rail.children[i];rail.scrollTop=Math.max(0,a.offsetTop-rail.offsetTop-rail.clientHeight/2+a.clientHeight/2)}}function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{picked=null;schedule()});$('#motion').addEventListener('click',schedule);update();})();

// v5：霸總解說影片，僅由讀者點擊載入與播放。


(()=>{'use strict';
 const storyboard=document.getElementById('ceo-storyboard');
 if(storyboard){
  const steps=[...storyboard.querySelectorAll('.ceo-reading-step')];
  let queued=false;
  const setActive=()=>{queued=false;let step=1;const line=window.innerHeight*(innerWidth<=850?.45:.38);steps.forEach((el,i)=>{if(el.getBoundingClientRect().top<=line)step=i+1});storyboard.dataset.activeStep=String(step);};
  const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(setActive)}};
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);setActive();
 }
 const grid=document.getElementById('drawcard-grid');
 const btn=document.getElementById('drawcard-btn');
 if(grid&&btn){
  const pool=[
   ['角色一致','五官與服裝都穩定','可用畫面'],
   ['對嘴失真','嘴型與台詞不同步','需重做'],
   ['場景跳接','辦公室突然變成走廊','需修整'],
   ['構圖成功','鏡位清楚、氛圍穩定','可用畫面'],
   ['手部崩壞','手指數量錯誤','需替換'],
   ['情緒到位','表情與情節相符','可用畫面'],
   ['角色跑掉','主角臉型前後不一致','需重做'],
   ['字幕遮擋','文字壓到關鍵畫面','需修整']
  ];
  function shuffle(){
   grid.innerHTML='';
   const arr=[...pool].sort(()=>Math.random()-.5).slice(0,4);
   arr.forEach((item,idx)=>{
    const [title,desc,quality]=item;
    const card=document.createElement('article');card.className='drawcard-card';
    card.innerHTML=`<div class="drawcard-thumb"><span>Batch ${idx+1}</span></div><div class="drawcard-meta"><strong>${title}</strong><p>${desc}</p><span class="drawcard-quality">${quality}</span></div>`;
    grid.append(card);
   });
  }
  btn.addEventListener('click',shuffle); shuffle();
 }
})();

// v8: optional transparent portrait files; no broken-image icons before upload.
document.querySelectorAll('.interview-portrait img').forEach(img=>{const ready=()=>{if(img.naturalWidth){img.hidden=false;img.parentElement.classList.add('has-portrait')}};img.addEventListener('load',ready);if(img.complete)ready()});
