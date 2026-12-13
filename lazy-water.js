/* The facade remains ExtraWater; the optional bundle installs ExtraWaterEngine. */
(()=>{
  'use strict';
  const source=new URL('shader.js',document.currentScript?.src || document.baseURI).href;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let generation=0,loading=null,visibilityObserver=null;
  function load() {
    if(window.ExtraWaterEngine)return Promise.resolve(window.ExtraWaterEngine);
    if(!loading) loading=new Promise((resolve,reject)=>{
      const script=document.createElement('script');script.src=source;script.async=true;
      script.onload=()=>{
        script.remove();
        if(window.ExtraWaterEngine) resolve(window.ExtraWaterEngine);
        else {loading=null;reject(new Error('Shader engine did not register'));}
      };
      script.onerror=()=>{script.remove();loading=null;reject(new Error('Shader bundle could not load'));};
      document.head.append(script);
    });
    return loading;
  }
  function destroy(){
    generation++;
    visibilityObserver?.disconnect();
    visibilityObserver=null;
    window.ExtraWaterEngine?.destroy();
  }
  async function start(canvas,version){
    try{
      const engine=await load();
      if(version!==generation || !canvas.isConnected || media.matches)return;
      await engine.mount();
    }catch(error){
      if(version===generation)canvas.dataset.reason=String(error?.message || 'shader-load-failed').slice(0,160);
    }
  }
  function mount(){
    destroy();
    const version=generation,canvas=document.querySelector('[data-water]');
    if(!canvas)return;
    const button=canvas.parentElement.querySelector('[data-motion]');
    if(button)button.hidden=true;
    canvas.dataset.effect='static-fallback';
    if(media.matches || !navigator.gpu){
      canvas.dataset.reason=media.matches?'reduced-motion':'webgpu-unavailable';return;
    }
    if(!('IntersectionObserver' in window)){
      void start(canvas,version);
      return;
    }
    const observer=new IntersectionObserver(entries=>{
      if(version!==generation || !entries.some(entry=>entry.isIntersecting))return;
      observer.disconnect();
      visibilityObserver=null;
      void start(canvas,version);
    },{rootMargin:'160px'});
    visibilityObserver=observer;
    observer.observe(canvas);
  }
  media.addEventListener('change',mount);
  window.ExtraWater={mount,destroy};
})();
