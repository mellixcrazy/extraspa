/* Cart feedback is confirmed by the count change, never by a click alone. */
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion:reduce)'),count=document.querySelector('#cart-count'),bag=document.querySelector('.bag');if(!count||!bag)return;
 let previous=Number(count.textContent),candidate=null,highlightTimer;const flights=new Set();
 function highlightBag(){bag.classList.add('cart-confirmed');clearTimeout(highlightTimer);highlightTimer=setTimeout(()=>bag.classList.remove('cart-confirmed'),1000);}

 document.addEventListener('click',event=>{const button=event.target.closest('button');if(!button||button.disabled||button.closest('.bag'))return;const r=button.getBoundingClientRect(),area=button.closest('.detail-layout,.source-card,.program-card,.certificate-builder,.certificate-layout');const image=area?.querySelector('img'),card=area?.querySelector('.gift-front .extra-logo');candidate={time:performance.now(),x:r.left+r.width/2,y:r.top+r.height/2,src:image?.currentSrc||image?.src,logo:card?.cloneNode(true)};},true);
 function fly(source){if(reduce.matches){return;}const target=bag.getBoundingClientRect();if(!target.width)return;
 const ghost=document.createElement('div');ghost.className='cart-flight';ghost.setAttribute('aria-hidden','true');ghost.setAttribute('popover','manual');
 if(source.src){const img=document.createElement('img');img.src=source.src;img.alt='';ghost.append(img);}else if(source.logo){for(const e of source.logo.querySelectorAll('[id]'))e.removeAttribute('id');ghost.append(source.logo);}else{ghost.textContent='✦';}
 Object.assign(ghost.style,{left:(source.x-40)+'px',top:(source.y-40)+'px'});document.body.append(ghost);if(ghost.showPopover)ghost.showPopover();flights.add(ghost);
 const dx=target.left+target.width/2-source.x,dy=target.top+target.height/2-source.y;
 const arcHeight=Math.min(65,Math.abs(dy)*.18+25);
 const smoothstep=value=>{const t=Math.max(0,Math.min(1,value));return t*t*(3-2*t);};
 const frames=Array.from({length:25},(_,i)=>{
  const t=i/24,arc=Math.sin(Math.PI*t)*arcHeight,scale=.94-.8*t;
  const opacity=smoothstep(t/.14)*(1-smoothstep((t-.65)/.35));
  return{offset:t,transform:`translate(${dx*t}px,${dy*t-arc}px) scale(${scale})`,opacity};
 });
 const animation=ghost.animate(frames,{duration:900,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
 const done=()=>{ghost.remove();flights.delete(ghost)};animation.finished.then(done,done);
 }
 new MutationObserver(()=>{const next=Number(count.textContent);if(next>previous){highlightBag();const source=candidate;candidate=null;if(source&&performance.now()-source.time<1500)fly(source);}previous=next;}).observe(count,{childList:true,characterData:true,subtree:true});
 window.addEventListener('hashchange',()=>{for(const f of flights){for(const a of f.getAnimations())a.cancel();f.remove();}flights.clear();candidate=null;});
})();
