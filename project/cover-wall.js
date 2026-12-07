/* Use the 100 numbered covers in the local cover folder. */
(()=>{
  const root=document.querySelector('#opening-covers');
  function img(src){const x=new Image();x.src=src;x.alt='';x.decoding='async';x.onerror=()=>{x.style.visibility='hidden'};return x}
  function render(paths){if(!paths.length)return;root.replaceChildren();for(let j=0;j<5;j++){const col=document.createElement('div');col.className='cover-stream';col.style.setProperty('--duration',`${65+j*12}s`);let group=paths.filter((_,i)=>i%5===j);if(!group.length)group=paths;while(group.length<10)group=group.concat(group);for(let k=0;k<2;k++){const block=document.createElement('div');block.className='cover-stream-group';group.forEach(src=>block.append(img(src)));col.append(block)}root.append(col)}}
  const paths=Array.from({length:100},(_,i)=>`cover/${String(i+1).padStart(3,'0')}.jpg`);
  render(paths);
  const hero=document.querySelector('#hero-bg');hero.replaceChildren(...paths.slice(0,24).map(img));const columns=document.querySelectorAll('#poster-columns .poster-col');columns.forEach((col,j)=>col.replaceChildren(...paths.filter((_,i)=>i%3===j).slice(0,13).map(img)));const caption=document.querySelector('.poster-overlay small');if(caption)caption.textContent='短劇封面素材';

})();
