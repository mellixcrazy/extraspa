/* Load before content.js. Await prepare() before rendering; parent owns route races. */
(()=>{
  'use strict';
  const base = new URL('.', document.currentScript?.src || document.baseURI);
  const S = window.ExtraSource, P = window.ExtraPhotos, files = window.ExtraDataManifest;
  const pending = new Map();
  const own = (object,key) => Object.prototype.hasOwnProperty.call(object,key);
  function request(file, apply) {
    if (!pending.has(file)) {
      const promise = Promise.resolve().then(()=>fetch(new URL(file,base))).then(response=>{
        if (!response.ok) throw new Error('ExtraData: '+file+' (HTTP '+response.status+')');
        return response.json();
      }).then(apply).catch(error=>{pending.delete(file);throw error;});
      pending.set(file,promise);
    }
    return pending.get(file);
  }
  function loadPages(keys) {
    if (typeof keys === 'string') keys = [keys];
    return Promise.all([...new Set(keys || [])].filter(key=>own(files,key)).map(key=>
      request(files[key], records=>{S.pages[key].records=records;return S.pages[key];})));
  }
  function loadCommon() {return request('data/common.json', data=>{S.common=data;return data;});}
  function loadReviews() {return request('data/reviews.json', data=>{Object.assign(S.reviews,data);return S.reviews;});}
  function loadAlbum(key) {
    return request('data/albums/'+key+'.json', photos=>{
      if (key==='network-photos') P.shared=photos;
      else P.galleries[key].photos=photos;
    });
  }
  const decode = text => {try{return decodeURIComponent(text);}catch{return text;}};
  const legacy = {love:'spa-lyubov-k-sebe',paradise:'spa-raiskoe-vremya',restore:'spa-vosstanovlenie-sil',arabian:'spa-arabskaya-skazka',coast:'spa-svezhest-poberezhya'};
  function sourceKey(product) {
    try {return decode(new URL(product.url,S.origin).pathname.replace(/^\/+|\/+$/g,'')) || 'home';}
    catch {return '';}
  }
  async function prepare(path='') {
    let route=String(path).replace(/^#\/?/,'').replace(/^\/+/, '').split('?')[0].replace(/\/+$/,'');
    const isPage=route.startsWith('page/');
    let key=decode(isPage?route.slice(5):route), pages=new Set(), tasks=[];
    let common=false;
    if (route.startsWith('service/') || route.startsWith('program/')) {
      const id=decode(route.slice(route.indexOf('/')+1));
      const product=route.startsWith('service/')?S.products.find(p=>p.id===id):
        S.products.find(p=>sourceKey(p)===(legacy[id]||id) || p.id===id);
      if (product) pages.add(sourceKey(product));
      common=true;
    } else {
      // Apply aliases to page/<key> too, before the parent canonicalizes them.
      switch(key) {
        case '': case 'home': break;
        case 'about': case 'aboutus': pages.add('aboutus');break;
        case 'salons': pages.add('aboutus');common=true;break;
        case 'conditions': pages.add('post');pages.add('answers');common=true;break;
        case 'certificate': case 'certificateforthesum': case 'sertifikat-na-summu':
          ['certificate','certificateforthesum','sertifikat-na-summu'].forEach(p=>pages.add(p));common=true;break;
        case 'delivery': case 'post': pages.add('post');common=true;break;
        case 'help': case 'answers': pages.add('answers');break;
        default: if (isPage || own(S.pages,key)) pages.add(key);
      }
      if (key==='feedback') tasks.push(loadReviews());
      if (key==='network-photos' || own(P.galleries,key)) {
        if (!route.startsWith('salon/')) tasks.push(loadAlbum(key));
        pages.add(key);pages.add('aboutus');common=true;
      }
    }
    if(common) tasks.push(loadCommon());
    tasks.push(loadPages([...pages]));
    await Promise.all(tasks);
  }
  window.ExtraData={prepare,loadPages,loadReviews,loadCommon};
})();
