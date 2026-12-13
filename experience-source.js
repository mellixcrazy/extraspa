import { animate as motion, inView, scroll } from 'motion';
import { mountScenes } from './interactive-scenes.js';
import { animate as anime, createTimeline } from 'animejs';
import { createElement, ShoppingBag, Plus, Check, Clock3, Gift, Mail, Images, ArrowRight } from 'lucide';

const ease=[0.23,1,0.32,1],media=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
let cleanups=[],running=new Set(),previousCount=0,dialogAnimation=null,dialogVersion=0,indicatorAnimation=null,indicatorPose=null;
const q=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=()=>media.matches,keyboard=()=>document.documentElement.dataset.input==='keyboard';
function icon(definition,extra=''){const el=createElement(definition,{width:20,height:20,'stroke-width':1.5,'aria-hidden':'true',focusable:'false'});el.classList.add('ui-icon');if(extra)el.classList.add(extra);return el;}
function run(el,frames,options={}){if(!el||reduced())return null;const a=motion(el,frames,{duration:.22,ease,...options});running.add(a);Promise.resolve(a).then(()=>running.delete(a),()=>running.delete(a));return a;}
function stopAll(){for(const dispose of cleanups)dispose();cleanups=[];for(const a of running){try{a.complete?.();a.cancel?.()}catch{}}running.clear();indicatorAnimation?.cancel();indicatorAnimation=null;indicatorPose=null;}
function bind(el,event,fn,options){if(!el)return;el.addEventListener(event,fn,options);cleanups.push(()=>el.removeEventListener(event,fn,options));}
function entrance(el,{delay=0,distance=18,duration=.48}={}){if(!el||reduced()||keyboard())return;run(el,{opacity:[0,1],transform:[`translateY(${distance}px)`,'translateY(0px)']},{delay,duration});}
function icons(root=document){
 for(const button of all('[data-add-program]',root)){if(!q('.ui-icon',button)){const mark=icon(Plus);if(button.classList.contains('quick-add'))button.replaceChildren(mark);else button.append(mark);}}
 for(const meta of all('.program-meta',root)){if(!q('.ui-icon',meta))meta.prepend(icon(Clock3));}
 for(const button of all('[data-format]',root)){const slot=q('.choice-icon',button);if(slot&&!slot.firstChild)slot.append(liveIcon(button.dataset.format==='digital'?'mail':'gift'));const state=q('.choice-state',button);if(state&&!state.firstChild)state.append(icon(Check));}
 for(const button of all('.venue-action',root)){const slot=q('.venue-action-icon',button);if(slot&&!slot.firstChild)slot.append(liveIcon('images'));const arrow=q('.venue-action-arrow',button);if(arrow&&!arrow.firstChild)arrow.append(icon(ArrowRight));}
 const bagButton=q('.bag');if(bagButton&&!q('.bag-label',bagButton)){const label=document.createElement('span');label.className='bag-label';label.textContent='Корзина';bagButton.insertBefore(label,q('#cart-count',bagButton));}
 const bag=q('.bag svg');if(bag&&!bag.classList.contains('ui-icon')){const wrap=document.createElement('span');wrap.className='bag-mark';wrap.append(liveIcon('bag'));bag.replaceWith(wrap);}
}
// Lucide SVG paths, animated locally with the existing Motion runtime.
function liveIcon(kind){const mark=icon({mail:Mail,gift:Gift,bag:ShoppingBag,images:Images}[kind]);mark.dataset.liveIcon=kind;const children=[...mark.children];const group=document.createElementNS('http://www.w3.org/2000/svg','g');group.classList.add('icon-part');const indices={mail:[0],gift:[2,3],bag:[0],images:[0,2,3]}[kind];for(const i of indices)group.append(children[i]);mark.append(group);return mark;}
function iconPose(mark,active){const part=q('.icon-part',mark);if(!part)return;const kind=mark.dataset.liveIcon;const transform=active?{mail:'translateY(-2px) scaleY(-0.5)',gift:'translateY(-3px) rotate(-6deg)',bag:'translateY(-1.5px) scaleX(1.12)',images:'translate(1px, -1px) rotate(5deg)'}[kind]:'translate(0px, 0px) rotate(0deg) scale(1)';mark._motion?.stop();mark._motion=run(part,{transform},{duration:.24});}
function interactiveIcons(){for(const mark of all('[data-live-icon]')){const trigger=mark.closest('a,button');if(!trigger)continue;bind(trigger,'pointerenter',e=>{if(fine.matches&&e.pointerType!=='touch')iconPose(mark,true)});bind(trigger,'pointerleave',()=>iconPose(mark,false));bind(trigger,'pointerdown',e=>{if(e.pointerType==='touch')iconPose(mark,true)});bind(trigger,'pointerup',e=>{if(e.pointerType==='touch'){const timer=setTimeout(()=>iconPose(mark,false),240);cleanups.push(()=>clearTimeout(timer))}});bind(trigger,'pointercancel',()=>iconPose(mark,false));cleanups.push(()=>{mark._motion?.cancel();q('.icon-part',mark)?.style.removeProperty('transform')});}}
function hero(){
 const root=q('.hero');if(!root||reduced()||keyboard())return;
 const timeline=createTimeline({defaults:{ease:'out(3)',duration:650}});
 const lines=all('.hero-line',root);for(const [i,line]of lines.entries())timeline.add(line,{opacity:[0,1],transform:['translateY(30px)','translateY(0px)']},i*75);
 timeline.add(q('.hero-copy>p',root),{opacity:[0,1],transform:['translateY(16px)','translateY(0px)'],duration:550},160);
 timeline.add(q('.hero-image',root),{clipPath:['inset(0% 0% 100% 0%)','inset(0% 0% 0% 0%)'],opacity:[.5,1],duration:800},80);
 timeline.add(q('.hero-actions',root),{opacity:[0,1],transform:['translateY(12px)','translateY(0px)'],duration:450},240);
 timeline.add(q('.hero-bottom',root),{opacity:[0,1],duration:400},330);
 running.add(timeline);cleanups.push(()=>{timeline.complete();timeline.revert();running.delete(timeline)});
 const mark=q('.brand-sun');if(mark){const fade=anime(mark,{opacity:[.45,1],duration:650,ease:'out(3)'});cleanups.push(()=>fade.revert())}
}
function reveals(){if(reduced()||keyboard())return;
 const groups=all('.program-grid,.story-split,.salon-preview,.faq,.about-lead');
 for(const group of groups){const dispose=inView(group,()=>{if(group.classList.contains('program-grid')){all('.program-card',group).forEach((card,i)=>entrance(card,{delay:i*.055,distance:20,duration:.5}));}else entrance(group,{distance:22,duration:.55});},{amount:.1});cleanups.push(dispose);}
}
function indicator(animate=true){const tabs=q('.filter-tabs'),selected=q('[data-filter][aria-pressed=true]');if(!tabs||!selected)return;let panel=q('.filter-indicator',tabs);if(!panel){panel=document.createElement('span');panel.className='filter-indicator';panel.setAttribute('aria-hidden','true');tabs.prepend(panel);tabs.dataset.enhanced='true';}
 const x=selected.offsetLeft,y=selected.offsetTop,w=selected.offsetWidth,h=selected.offsetHeight,old=indicatorPose;indicatorAnimation?.cancel();panel.style.width=w+'px';panel.style.height=h+'px';panel.style.top='0';panel.style.left='0';const target=`translate(${x}px,${y}px) scaleX(1)`;
 if(old&&animate&&!reduced()&&!keyboard()){indicatorAnimation=run(panel,{transform:[`translate(${old.x}px,${old.y}px) scaleX(${old.w/w})`,target]},{duration:.24});}else panel.style.transform=target;indicatorPose={x,y,w};
}
function filterState(){const list=q('#program-results');if(!list)return;const count=list.children.length;const caption=q('#catalog-count');if(caption)caption.textContent=count+' '+(count===1?'программа':count<5?'программы':'программ');icons(list);indicator();if(!reduced()&&!keyboard())all('.program-card',list).forEach((el,i)=>entrance(el,{distance:10,delay:i*.035,duration:.28}));}
function giftTilt(){if(!fine.matches||reduced())return;for(const art of all('.gift-art')){const card=q('.gift-card',art);if(!card)continue;let frame=0,a=null;const restore=()=>{cancelAnimationFrame(frame);a?.stop();a=run(card,{transform:'perspective(900px) rotateX(0deg) rotateY(0deg) rotateZ(-7deg)'},{type:'spring',duration:.5,bounce:.2});};
 bind(art,'pointermove',event=>{if(event.pointerType==='touch')return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const r=art.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;a?.stop();a=run(card,{transform:`perspective(900px) rotateX(${-y*5}deg) rotateY(${x*7}deg) rotateZ(-7deg)`},{duration:.28});});});bind(art,'pointerleave',restore);cleanups.push(()=>{cancelAnimationFrame(frame);a?.cancel();card.style.removeProperty('transform')});}}
function accordions(){for(const detail of all('details')){const summary=q('summary',detail);let a=null,target=detail.open,version=0;
 bind(summary,'click',event=>{event.preventDefault();target=!target;const id=++version;a?.stop();if(reduced()||event.detail===0){detail.open=target;detail.style.height='';detail.style.overflow='';return;}
 const start=detail.getBoundingClientRect().height;if(target)detail.open=true;const end=target?detail.scrollHeight:summary.getBoundingClientRect().height+parseFloat(getComputedStyle(detail).paddingTop)+parseFloat(getComputedStyle(detail).paddingBottom)+1;
 detail.style.height=start+'px';detail.style.overflow='hidden';a=run(detail,{height:[start+'px',end+'px']},{duration:.22});if(target)entrance(q('p',detail),{distance:4,duration:.2});Promise.resolve(a).then(()=>{if(id!==version)return;detail.open=target;detail.style.height='';detail.style.overflow='';});});cleanups.push(()=>{version++;a?.cancel();detail.style.height='';detail.style.overflow='';});}}
function recipient(){const input=q('#recipient'),message=q('.certificate-preview .gift-card p');if(!input||!message)return;message.classList.add('gift-message');const sync=()=>{const value=input.value.trim();message.textContent=value||'Время для вас.';message.classList.toggle('personal',!!value);message.title=value;};sync();bind(input,'input',sync);}
function mount(){stopAll();icons();interactiveIcons();hero();reveals();recipient();accordions();giftTilt();mountScenes({motion,scroll,reduced,keyboard,register:fn=>cleanups.push(fn)});indicator(false);const tabs=q('.filter-tabs');if(tabs){const ro=new ResizeObserver(()=>indicator(false));ro.observe(tabs);cleanups.push(()=>ro.disconnect());}
 const head=q('.page-head');if(head)entrance(head,{distance:12,duration:.32});
 const form=q('.certificate-form');if(form)entrance(form,{delay:.08,distance:14,duration:.4});
}
function bag(){const el=q('#cart-count'),bag=q('.bag-mark');if(!el)return;const next=Number(el.textContent);if(next===previousCount)return;previousCount=next;if(!reduced()&&!keyboard()){run(el,{transform:['translateY(-4px)','translateY(0px)'],opacity:[.35,1]},{duration:.18});if(bag){const a=anime(bag,{transform:['rotate(-9deg)','rotate(4deg)','rotate(0deg)'],duration:340,ease:'out(3)'});cleanups.push(()=>a.revert());}}
}
function toast(){const notice=q('#notice');if(!notice)return;const text=notice.textContent;const label=document.createElement('span');label.textContent=text;notice.replaceChildren(icon(Check),label);}
function selection(){const value=q('#certificate-total'),cardValue=q('#preview-value');if(!keyboard()){entrance(value,{distance:5,duration:.18});entrance(cardValue,{distance:4,duration:.18});}}
function openedDialog(dialog){dialogVersion++;dialogAnimation?.cancel();dialog.dataset.closing='false';if(reduced()||keyboard())return;dialogAnimation=run(dialog,{opacity:[0,1],transform:['translateY(12px) scale(.97)','translateY(0px) scale(1)']},{duration:.25});}
function closeDialog(dialog,finish){if(!dialog.open)return false;if(reduced()||keyboard()){dialogAnimation?.cancel();dialog.style.opacity='';dialog.style.transform='';dialog.dataset.closing='false';return false;}if(dialog.dataset.closing==='true')return true;const id=++dialogVersion;dialogAnimation?.stop();dialog.dataset.closing='true';dialogAnimation=run(dialog,{opacity:0,transform:'translateY(10px) scale(.98)'},{duration:.18});Promise.resolve(dialogAnimation).then(()=>{if(id!==dialogVersion)return;finish();dialog.style.opacity='';dialog.style.transform='';dialog.dataset.closing='false';});return true;}
function cartContents(){icons(q('#cart-body'));for(const [i,item]of all('.cart-item').entries())entrance(item,{delay:i*.035,distance:5,duration:.18});const success=q('.demo-success');if(success){if(!q('.result-mark',success)){const mark=icon(Check,'result-mark');success.prepend(mark);}entrance(success,{distance:8,duration:.24});}}
function added(button){if(!button||!button.classList.contains('quick-add'))return;const mark=q('svg',button);if(mark)mark.replaceWith(icon(Check));button.classList.add('added');button.setAttribute('aria-label','Добавлено в демокорзину');setTimeout(()=>{if(button.isConnected){q('svg',button)?.replaceWith(icon(Plus));button.classList.remove('added');button.setAttribute('aria-label',button.dataset.addLabel||'Добавить в демокорзину')}},1200);}
document.addEventListener('pointerdown',()=>document.documentElement.dataset.input='pointer',true);
document.addEventListener('keydown',()=>document.documentElement.dataset.input='keyboard',true);
document.addEventListener('change',event=>{if(event.target.id==='sort')requestAnimationFrame(filterState)});
document.addEventListener('click',event=>{const target=event.target.closest('button');if(!target)return;if(target.dataset.filter)requestAnimationFrame(filterState);if(target.dataset.amount||target.dataset.format)requestAnimationFrame(selection);if(target.dataset.addProgram)requestAnimationFrame(()=>added(target));if(target.hasAttribute('data-cart-back'))requestAnimationFrame(cartContents);});
media.addEventListener('change',()=>{stopAll();for(const el of all('[style]',q('#main'))){if(el.style.opacity==='0')el.style.opacity='1';}mount()});
window.ExtraExperience={mount,bag,toast,openedDialog,closeDialog,cartContents,versions:{anime:'4.5.0',motion:'14.14.0',icons:'lucide 1.73.0'}};
