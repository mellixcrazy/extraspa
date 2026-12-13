import {createShader} from 'shaders/js';
const preferenceKey='extraspa-water-paused';
let generation=0,active=null,observer=null,sizing=null,abort=null,paused=false;
try{paused=sessionStorage.getItem(preferenceKey)==='true';}catch{}
const media=matchMedia('(prefers-reduced-motion: reduce)');
function destroy(){
 generation++;observer?.disconnect();observer=null;sizing?.disconnect();sizing=null;
 abort?.abort();abort=null;active?.destroy();active=null;
}
async function mount(){
 destroy();
 const version=generation,canvas=document.querySelector('[data-water]');if(!canvas)return;
 const button=canvas.parentElement.querySelector('[data-motion]');
 if(button)button.hidden=true;
 canvas.style.opacity='';canvas.dataset.effect='static-fallback';delete canvas.dataset.reason;
 if(media.matches||!navigator.gpu){canvas.dataset.reason=media.matches?'reduced-motion':'webgpu-unavailable';return;}
 const tokens=getComputedStyle(document.documentElement),themeColor=(name,fallback)=>tokens.getPropertyValue(name).trim()||fallback;
 let failed=false,visible=true,instance=null;
 const current=()=>version===generation&&canvas.isConnected;
 const sync=()=>{if(paused||!visible||document.hidden||failed)instance.pause();else instance.resume();};
 const label=()=>{if(button){button.textContent=paused?'Продолжить эффект':'Приостановить эффект';button.setAttribute('aria-pressed',String(paused));}};
 try{
  instance=await createShader(canvas,{components:[{type:'MeshGradient',props:{colorA:themeColor('--theme-shader-a','#5b7968'),colorB:themeColor('--theme-shader-b','#e7e4c8'),stops:null,speed:0.12,smoothness:3,variation:0.15}},{type:'SimplexNoise',props:{scale:1,speed:0.09,opacity:0.05,blendMode:'softLight'}}]},{disableTelemetry:true,observeElement:false,onError:(reason)=>{
   if(!current())return;
   failed=true;canvas.dataset.reason=String(reason).slice(0,160);canvas.dataset.effect='static-fallback';
   if(button)button.hidden=true;
   instance?.pause();
  }});
  if(!current()||failed||media.matches){instance.destroy();return;}
  active=instance;canvas.dataset.effect='shaders-webgpu';if(button)button.hidden=false;
  label();sync();abort=new AbortController();
  button?.addEventListener('click',()=>{
   paused=!paused;try{sessionStorage.setItem(preferenceKey,String(paused));}catch{}
   sync();label();
  },{signal:abort.signal});
  observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});observer.observe(canvas);
  sizing=new ResizeObserver(()=>{const r=canvas.parentElement.getBoundingClientRect();instance.resize(r.width,r.height);sync();});sizing.observe(canvas.parentElement);
  document.addEventListener('visibilitychange',sync,{signal:abort.signal});
 }catch(error){
  if(!current())return;
  destroy();canvas.dataset.reason=String(error?.message||'initialization-failed').slice(0,160);
  canvas.dataset.effect='static-fallback';if(button)button.hidden=true;
 }
}
window.ExtraWaterEngine={mount,destroy};
