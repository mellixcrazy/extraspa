let selectedPhoto=null;
document.addEventListener('click',event=>{
 const link=event.target.closest('a.program-photo');
 if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.detail===0)return;
 const image=link.querySelector('img'),r=link.getBoundingClientRect();
 if(!image||!image.complete||r.bottom<0||r.top>innerHeight)return;
 selectedPhoto={src:image.currentSrc,hash:link.hash,rect:{x:r.x,y:r.y,width:r.width,height:r.height},time:performance.now()};
},true);

export function mountScenes({motion,scroll,reduced,keyboard,register}){
 const q=(selector,root=document)=>root.querySelector(selector);
 const moving=!reduced();
 const hero=q('.hero');
 if(hero&&moving){
  const image=q('.hero-image img',hero);
  const animation=motion(image,{transform:['translateY(0%) scale(1)','translateY(7%) scale(1.12)']},{ease:'linear'});
  const cancel=scroll(animation,{target:hero,offset:['start start','end start']});
  register(()=>{cancel();animation.cancel();image.style.removeProperty('transform')});
 }
 const stage=q('.gift-section'),drift=stage&&q('.gift-drift',stage);
 if(stage&&drift&&moving){
  stage.dataset.scene='scroll-card';
  const animation=motion(drift,{transform:['perspective(1100px) translateY(35px) rotateY(-24deg) rotateZ(-8deg) scale(.88)','perspective(1100px) translateY(0px) rotateY(0deg) rotateZ(7deg) scale(1.12)','perspective(1100px) translateY(-25px) rotateY(24deg) rotateZ(13deg) scale(.97)']},{ease:'linear'});
  const options={target:stage,offset:matchMedia('(min-width:801px)').matches?['start start','end end']:['start end','end start']};
  const cancel=scroll(animation,options);let phase='';const cancelPhase=scroll(progress=>{const next=progress<.34?'arrival':progress<.72?'pause':'gift';if(next!==phase){phase=next;stage.dataset.sceneStep=next}},options);register(()=>{cancelPhase();delete stage.dataset.sceneStep});
  register(()=>{cancel();animation.cancel();drift.style.removeProperty('transform');delete stage.dataset.scene});
 }
 for(const art of document.querySelectorAll('.gift-art')){
  const button=q('[data-turn-card]',art),turner=q('.gift-turner',art),front=q('.gift-front',art),back=q('.gift-back',art);
  if(!button||!turner)continue;
  let animation=null,flipped=button.getAttribute('aria-pressed')==='true';
  turner.style.transform=`rotateY(${flipped?180:0}deg)`;
  const turn=event=>{
   flipped=!flipped;animation?.stop();
   button.setAttribute('aria-pressed',String(flipped));
   button.firstChild.textContent=flipped?'Лицевая сторона ':'Обратная сторона ';
   front.setAttribute('aria-hidden',String(flipped));back.setAttribute('aria-hidden',String(!flipped));
   const target=`rotateY(${flipped?180:0}deg)`;
   if(reduced()||event.detail===0)turner.style.transform=target;
   else animation=motion(turner,{transform:target},{type:'spring',duration:.5,bounce:.1});
  };
  button.addEventListener('click',turn);
  register(()=>{button.removeEventListener('click',turn);animation?.cancel();turner.style.transform=`rotateY(${flipped?180:0}deg)`});
 }
 if(matchMedia('(hover: hover) and (pointer: fine)').matches&&moving){
  for(const button of document.querySelectorAll('.btn')){
   const icon=q('svg',button);if(!icon)continue;
   let orbit=icon.parentElement;
   if(!orbit.classList.contains('magnetic-icon')){orbit=document.createElement('span');orbit.className='magnetic-icon';orbit.setAttribute('aria-hidden','true');icon.replaceWith(orbit);orbit.append(icon)}
   let frame=0,animation=null;
   const retarget=(x,y)=>{animation?.stop();animation=motion(orbit,{transform:`translate(${x}px,${y}px)`},{type:'spring',duration:.5,bounce:.2})};
   const move=event=>{if(event.pointerType==='touch')return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const r=button.getBoundingClientRect();retarget(((event.clientX-r.left)/r.width-.5)*12,((event.clientY-r.top)/r.height-.5)*8)})};
   const leave=()=>{cancelAnimationFrame(frame);retarget(0,0)};
   button.addEventListener('pointermove',move);button.addEventListener('pointerleave',leave);
   register(()=>{button.removeEventListener('pointermove',move);button.removeEventListener('pointerleave',leave);cancelAnimationFrame(frame);animation?.cancel();orbit.style.removeProperty('transform')});
  }
 }
 const source=selectedPhoto;selectedPhoto=null;
 const destination=q('.detail-layout>img');
 if(!source||!destination||!moving||keyboard()||source.hash!==location.hash||performance.now()-source.time>2000)return;
 if(new URL(destination.src).href!==source.src)return;
 const target=destination.getBoundingClientRect(),r=source.rect;
 if(!target.width||!target.height)return;
 const flight=document.createElement('img');flight.className='photo-flight';flight.alt='';flight.setAttribute('aria-hidden','true');flight.src=source.src;
 Object.assign(flight.style,{left:r.x+'px',top:r.y+'px',width:r.width+'px',height:r.height+'px'});
 document.body.append(flight);destination.style.opacity='0';document.querySelector('#main').dataset.photoTransition='active';
 const a=motion(flight,{transform:['translate(0px,0px) scale(1,1)',`translate(${target.x-r.x}px,${target.y-r.y}px) scale(${target.width/r.width},${target.height/r.height})`]},{duration:.5,ease:[.23,1,.32,1]});
 let finished=false;
 const finish=()=>{if(finished)return;finished=true;flight.remove();destination.style.removeProperty('opacity');delete document.querySelector('#main').dataset.photoTransition};
 Promise.resolve(a).then(finish,finish);register(()=>{a.cancel();finish()});
}
