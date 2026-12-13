/* Visibility events only: CSS does the motion, with no JS animation loop. */
(() => {
  const seen = new WeakSet();
  const ns='http://www.w3.org/2000/svg';let serial=0;
  function node(tag,attrs={}){const el=document.createElementNS(ns,tag);for(const [key,value]of Object.entries(attrs))el.setAttribute(key,value);return el;}
  function gild(mark){
    const word=mark.querySelector('.logo-wordmark');if(!word||mark.querySelector('[data-logo-gold]'))return;
    const id='extra-gold-'+(++serial),box=word.getBBox();if(!box.width)return;
    const defs=node('defs',{'data-logo-gold':''});
    const gold=node('linearGradient',{id:id+'-base',x1:'0%',y1:'0%',x2:'100%',y2:'25%'});
    for(const [offset,tone]of [['0%','deep'],['26%','mid'],['45%','light'],['62%','mid'],['100%','deep']])gold.append(node('stop',{offset,class:'gold-stop-'+tone}));
    const shine=node('linearGradient',{id:id+'-shine',x1:'0%',y1:'0%',x2:'100%',y2:'12%'});
    for(const [offset,color,opacity]of [['0%','#ffe7a3','0'],['22%','#ffd252','.12'],['38%','#ffe486','.48'],['48%','#fff5cc','.98'],['57%','#fff0a0','.72'],['72%','#ffd252','.15'],['100%','#ffe7a3','0']])shine.append(node('stop',{offset,'stop-color':color,'stop-opacity':opacity}));
    const clip=node('clipPath',{id:id+'-letters',clipPathUnits:'userSpaceOnUse'});
    for(const shape of word.children)if(['path','polygon'].includes(shape.tagName))clip.append(shape.cloneNode(true));
    defs.append(gold,shine,clip);mark.prepend(defs);word.style.setProperty('--logo-gold-paint','url(#'+id+'-base)');
    const glint=node('g',{class:'logo-gold-sheen','clip-path':'url(#'+id+'-letters)','aria-hidden':'true'});
    glint.append(node('rect',{x:box.x-box.width*.65,y:box.y-4,width:box.width*.65,height:box.height+8,fill:'url(#'+id+'-shine)'}));
    word.append(glint);
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      // A mark hidden at mount has no SVG bounds. Retry when it becomes visible.
      if (isIntersecting) gild(target);
      target.classList.toggle('is-logo-visible', isIntersecting);
    }
  }, { threshold: 0.1 }) : null;
  function register(root) {
    if (!(root instanceof Element || root instanceof Document)) return;
    const marks = root.matches?.('.extra-logo') ? [root] : root.querySelectorAll('.extra-logo');
    for (const mark of marks) {
      if (seen.has(mark)) continue;
      gild(mark);
      seen.add(mark);
      if (observer) observer.observe(mark);
      else mark.classList.add('is-logo-visible');
    }
  }
  register(document);
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.removedNodes) {
        if (!(node instanceof Element)) continue;
        const marks = node.matches('.extra-logo') ? [node] : node.querySelectorAll('.extra-logo');
        for (const mark of marks) { observer?.unobserve(mark); seen.delete(mark); }
      }
      for (const node of record.addedNodes) register(node);
    }
  }).observe(document.body, { childList: true, subtree: true });
  const visibility = () => document.documentElement.classList.toggle('logo-page-hidden', document.hidden);
  document.addEventListener('visibilitychange', visibility);
  visibility();
})();
