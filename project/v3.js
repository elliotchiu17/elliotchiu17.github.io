(()=>{'use strict';const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],pad=n=>String(n).padStart(2,'0'),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const specs=[['開場','#cinema-opening'],['短劇片段','#ep-video'],['中國AI短劇介紹','#ep2'],['生活周遭的人怎麼看？','#ep1'],['時間的三種分類','#ep-traits'],['視覺說服與觀看習慣','#ep-visual'],['AI短劇的生產與產業衝擊','#ep-data'],['短劇封面與題材','#ep3'],['供給增加與回本挑戰','#ep9'],['免費追劇背後的生意','#ep10'],['連續扣款與假冒App','#ep4'],['仿冒平台與風險','#fraud'],['結尾','#ep13'],['參考資料','#ep14']];
const nodes=specs.map(x=>$(x[1])),rail=$('#rail-list'),menu=$('#episodes'),shell=$('.report-shell');nodes.forEach(x=>x.classList.add('episode-anchor'));
function entry(name,i){const a=document.createElement('a');a.className='rail-entry';a.href=specs[i][1];const b=document.createElement('b'),t=document.createElement('span');b.textContent=pad(i+1);t.textContent=name;a.append(b,t);return a}specs.forEach(([n],i)=>{rail.append(entry(n,i));menu.append(entry(n,i))});$('#menu').onclick=()=>{menu.hidden=!menu.hidden;$('#menu').setAttribute('aria-expanded',String(!menu.hidden))};menu.addEventListener('click',e=>{if(e.target.closest('a')){menu.hidden=true;$('#menu').setAttribute('aria-expanded','false')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.hidden=true;$('#menu').setAttribute('aria-expanded','false')}});
const cl=$('#rail-comment-list');all('.interview-copy').forEach(x=>{const d=document.createElement('div');d.className='rail-comment';d.textContent=x.querySelector('h3').textContent;const q=document.createElement('small');q.textContent=x.querySelector('p').textContent;d.append(q);cl.append(d)});function tab(c){rail.hidden=c;cl.hidden=!c;$('#rail-comments').classList.toggle('selected',c);$('#rail-episodes').classList.toggle('selected',!c)}$('#rail-episodes').onclick=()=>tab(false);$('#rail-comments').onclick=()=>tab(true);
const paths=Array.from({length:100},(_,i)=>`cover/${String(i+1).padStart(3,'0')}.jpg`);const root=$('#opening-covers');for(let j=0;j<5;j++){const col=document.createElement('div');col.className='cover-stream';col.style.setProperty('--duration',`${37+j*6}s`);let group=paths.filter((_,i)=>i%5===j);for(let k=0;k<2;k++){const block=document.createElement('div');block.className='cover-stream-group';group.forEach(src=>{const im=new Image();im.src=src;im.alt='';im.decoding='async';block.append(im)});col.append(block)}root.append(col)}
const frame=$('.cinema-frame'),zoom=$('#cover-zoom'),video=$('#feature-video'),play=$('#video-play'),status=$('#video-status');let picked=null,origin=null,openingDismissed=false;
function pick(){const f=frame.getBoundingClientRect();const visible=all('#opening-covers img').filter(im=>{const r=im.getBoundingClientRect();return r.top>=f.top+8&&r.bottom<=f.bottom-8&&r.left>=f.left&&r.right<=f.right&&r.width>0});picked=visible[Math.floor(Math.random()*visible.length)]||all('#opening-covers img')[0];const r=picked.getBoundingClientRect();origin={x:r.left-f.left,y:r.top-f.top,w:r.width,h:r.height};}
// 將影片上傳為 project/video/intro.mp4，或修改下方路徑。只在點擊時載入。
// 影片路徑：project/video/intro.mp4。保留手動播放及原生控制列。
const VIDEO_SRC=video.dataset.src||'video/intro.mp4';
function videoError(){
 const code=video.error?.code;const msg=code===3?'影片解碼失敗，請確認為 H.264 / AAC MP4。':code===4?'找不到影片或格式不支援，請確認檔名、部署及編碼。':code===2?'影片下載失敗，請確認網路或部署。':'影片未能播放，請重試。';
 video.hidden=true;play.hidden=false;status.replaceChildren(document.createTextNode(msg+' '));const link=document.createElement('a');link.href=VIDEO_SRC;link.target='_blank';link.rel='noopener';link.textContent='直接開啟影片檔';status.append(link);
}
play.onclick=()=>{openingDismissed=true;schedule();status.textContent='';video.hidden=false;play.hidden=true;video.src=new URL(VIDEO_SRC,document.baseURI).href;video.load();video.play().catch(e=>{if(e.name!=='AbortError')videoError()});};
video.addEventListener('error',videoError);video.addEventListener('playing',()=>{status.textContent=''});video.addEventListener('ended',()=>{status.textContent='播放完畢，向下滑動閱讀報導。'});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}}),{threshold:.22});all('.chat-message').forEach(e=>observer.observe(e));
let active=-1,queued=false;const header=$('.top');function update(){queued=false;const hide=scrollY<24&&!header.matches(':focus-within');header.classList.toggle('intro-hidden',hide);header.inert=hide;document.body.classList.toggle('at-opening-top',hide);if(hide){menu.hidden=true;$('#menu').setAttribute('aria-expanded','false')} const h=innerHeight,r=$('#cinema-opening').getBoundingClientRect(),f=clamp(-r.top/Math.max(1,r.height-h+50));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('paused');
const z=clamp((f-.18)/.42), ready=f>=.76, reveal=clamp((f-.64)/.12);
const openingVisible=r.bottom>h*.45&&f>=.20&&!openingDismissed;
const refs=$('#ep14').getBoundingClientRect(),footer=$('.credits').getBoundingClientRect();
const endingVisible=refs.top<h*.78&&footer.top>85;
const desktop=innerWidth>850, showRail=desktop&&(openingVisible||endingVisible);
document.body.classList.toggle('opening-rail',desktop&&openingVisible);document.body.classList.toggle('ending-rail',desktop&&endingVisible);document.body.classList.toggle('rail-visible',showRail);
const railBox=$('.episode-rail');railBox.inert=!showRail;railBox.setAttribute('aria-hidden',String(!showRail));railBox.style.setProperty('--rail-limit',endingVisible?Math.max(0,footer.top-70)+'px':'100vh');
frame.style.setProperty('--title-opacity',1-clamp(z*2));frame.style.setProperty('--shade',1-z*.7);
if(z>0||ready){if(!picked)pick();const w=frame.clientWidth,hf=frame.clientHeight,e=reduced?1:z*z*(3-2*z),reserve=desktop&&openingVisible?Math.min(330,Math.max(220,innerWidth*.24))+24:0,available=Math.max(1,w-reserve),tw=Math.min(available*.94,hf*.94*16/9),th=tw*9/16;
Object.assign(zoom.style,{display:'block',left:`${origin.x+((available-tw)/2-origin.x)*e}px`,top:`${origin.y+((hf-th)/2-origin.y)*e}px`,width:`${origin.w+(tw-origin.w)*e}px`,height:`${origin.h+(th-origin.h)*e}px`});root.style.opacity=String(.65*(1-e));zoom.style.setProperty('--video-reveal',reveal);zoom.classList.toggle('video-ready',ready);zoom.querySelector('.opening-video').inert=!ready;
}else{zoom.style.display='none';root.style.opacity='';picked=null;origin=null;zoom.classList.remove('video-ready');zoom.querySelector('.opening-video').inert=true;}
let i=0;nodes.forEach((n,j)=>{if(n.getBoundingClientRect().top<h*.38)i=j});if(r.bottom>h*.45)i=f>=.60?1:0;if(endingVisible)i=13;shell.classList.add('full');
$('#current').textContent=pad(i+1);$('#player-label').textContent=`EP ${pad(i+1)}　${specs[i][0]}`;$('#prev').href=specs[Math.max(0,i-1)][1];$('#next-ep').href=specs[Math.min(13,i+1)][1];$('#rail-current').textContent=`EP ${pad(i+1)} / 14`;$('#rail-fill').style.width=(i+1)/14*100+'%';const total=document.documentElement.scrollHeight-h;$('#progress').style.width=(total?scrollY/total*100:0)+'%';const nr=nodes[i].getBoundingClientRect();$('#player-progress').style.width=clamp((h*.38-nr.top)/Math.max(1,nr.height))*100+'%';if(i!==active){active=i;[rail,menu].forEach(root=>[...root.children].forEach((a,j)=>{a.classList.toggle('active',j===i);if(j===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}));const a=rail.children[i];rail.scrollTop=Math.max(0,a.offsetTop-rail.offsetTop-rail.clientHeight/2+a.clientHeight/2)}}function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{picked=null;schedule()});$('#motion').addEventListener('click',schedule);update();})();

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
  // 依照實際圖片內容修改這份清單；檔名及描述一一對應。
  const pool=[
   ['001','角色一致','五官與服裝都穩定','可用畫面'],['002','構圖成功','鏡位與提示詞相符','可用畫面'],['003','情緒到位','人物表情符合需求','可用畫面'],
   ['004','人物不一致','相貌與設定不同','需重做'],['005','人物不一致','角色五官與設定不同','需重做'],['006','人物不一致','角色外觀不一致','需重做'],
   ['007','手部瑕疵','手部形態不自然','需修整'],['008','肢體瑕疵','肢體形態不自然','需修整'],
   ['009','服裝不符','西裝設定不符','需重做'],['010','服裝不符','衣著與提示詞不同','需重做'],
   ['011','場景不符','辦公室設定不符','需重做'],['012','構圖不符','鏡位與需求不同','需修整']
  ];
  function shuffle(){
   grid.replaceChildren();const arr=[...pool];for(let i=arr.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[arr[i],arr[k]]=[arr[k],arr[i]];}
   arr.slice(0,4).forEach(([id,title,desc,quality],idx)=>{
    const card=document.createElement('article');card.className='drawcard-card';
    card.innerHTML=`<div class="drawcard-thumb"><span>圖片 ${id} 預留</span></div><div class="drawcard-meta"><strong>${title}</strong><p>${desc}</p><span class="drawcard-quality">${quality}</span></div>`;
    const thumb=card.querySelector('.drawcard-thumb'),img=new Image();img.alt=title;img.hidden=true;img.onload=()=>{img.hidden=false;thumb.classList.add('has-image')};img.src=`assets/drawcard/${id}.png`;thumb.prepend(img);grid.append(card);
   });
  }
  btn.addEventListener('click',shuffle); shuffle();
 }
})();

// v10.5：先綁定事件再指定 src，避免 hidden + lazy 造成載入停滯。
document.querySelectorAll('.interview-portrait img').forEach(img=>{
 const id=img.closest('[data-person]').dataset.person;
 const paths=[img.dataset.src,`assets/portraits/受訪者照片${id}.png`,`assets/portraits/${id}.png`];
 let i=0;const parent=img.parentElement;
 img.loading='eager';
 img.onload=()=>{if(img.naturalWidth>0){img.hidden=false;parent.classList.add('has-portrait')}};
 img.onerror=()=>{if(++i<paths.length)img.src=new URL(paths[i],document.baseURI).href;else{img.hidden=true;parent.classList.remove('has-portrait')}};
 img.src=new URL(paths[0],document.baseURI).href;
});

// v9: the night scene gradually emerges from darkness as the reader enters.
(()=>{const scene=document.querySelector('#rescue-scene');if(!scene)return;let busy=false;function update(){busy=false;const r=scene.getBoundingClientRect(),h=innerHeight;const p=Math.max(0,Math.min(1,(h-r.top)/(h*.82)));scene.style.setProperty('--rescue-reveal',p); }function schedule(){if(!busy){busy=true;requestAnimationFrame(update)}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update()})();
