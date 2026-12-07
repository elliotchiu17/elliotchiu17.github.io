/* Prefer cover/manifest.json; otherwise discover public GitHub repository images. */
(()=>{
  const root=document.querySelector('#opening-covers');
  const fallback=window.DRAMA?.covers||[];
  function img(src){const x=new Image();x.src=src;x.alt='';x.decoding='async';x.onerror=()=>{x.style.visibility='hidden'};return x}
  function render(paths){if(!paths.length)return;root.replaceChildren();for(let j=0;j<5;j++){const col=document.createElement('div');col.className='cover-stream';col.style.setProperty('--duration',`${65+j*12}s`);let group=paths.filter((_,i)=>i%5===j);if(!group.length)group=paths;while(group.length<10)group=group.concat(group);for(let k=0;k<2;k++){const block=document.createElement('div');block.className='cover-stream-group';group.forEach(src=>block.append(img(src)));col.append(block)}root.append(col)}}
  render(fallback.slice(0,35));
  const valid=x=>typeof x==='string'&&/\.(jpg|jpeg|png|webp|avif)$/i.test(x);
  const path=x=>'cover/'+encodeURIComponent(x.replace(/^cover\//,''));
  async function discover(){let names=[];try{const r=await fetch('cover/manifest.json');if(r.ok){const data=await r.json();if(Array.isArray(data))names=data.filter(valid)}}catch(e){}if(!names.length){try{const r=await fetch('https://api.github.com/repos/elliotchiu17/project/contents/cover');if(r.ok){const data=await r.json();if(Array.isArray(data))names=data.filter(x=>x.type==='file'&&valid(x.name)).map(x=>x.name)}}catch(e){}}if(names.length){names.sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));const paths=names.map(path);render(paths.slice(0,100));const hero=document.querySelector('#hero-bg');hero.replaceChildren(...paths.slice(0,24).map(img));const columns=document.querySelectorAll('#poster-columns .poster-col');columns.forEach((col,j)=>col.replaceChildren(...paths.filter((_,i)=>i%3===j).slice(0,13).map(img)));const caption=document.querySelector('.poster-overlay small');if(caption)caption.textContent='短劇封面素材';}}
  discover();
})();
