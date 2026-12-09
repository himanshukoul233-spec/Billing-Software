/* Vyapar Book Bazaar product-photo resolver.
   Uses shop-uploaded photos first, then Open Food Facts for packaged grocery items,
   then Wikimedia Commons product photography. Keeps a small browser cache. */
(function(){
 'use strict';
 const CACHE_KEY='vb_bazaar_product_photo_v1';
 let cache={};
 try{cache=JSON.parse(localStorage.getItem(CACHE_KEY)||'{}')||{};}catch(e){}
 const pending=new Set();
 const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 const categoryTerms={kirana:'grocery food ingredient',cosmetics:'cosmetic personal care product',hosiery:'clothing apparel',medical:'medical healthcare product',mobile:'mobile phone electronic accessory',electrical:'electrical hardware product',lights:'LED lighting product',hardware:'hardware tool',stationery:'stationery school supply',home_kitchen:'kitchen household product',samosa_kachori:'Indian samosa kachori food',mithai:'Indian mithai sweet',optical:'eyeglasses eyewear',home:'household cleaning product',kitchen:'kitchenware',fruits:'fresh fruit vegetable'};
 function save(){try{localStorage.setItem(CACHE_KEY,JSON.stringify(cache));}catch(e){}}
 function cleanQuery(name,cat){let n=String(name||'').replace(/\b(\d+(?:\.\d+)?\s?(?:g|kg|ml|l|pcs?|piece|pack|packet|inch|cm))\b/ig,'').replace(/\b(pack of|combo of|set of)\s*\d+\b/ig,'').trim();return (n+' '+(categoryTerms[cat]||'product')+' product photo').slice(0,120);}
 async function openFoodFacts(name){
   const q=encodeURIComponent(String(name||'').replace(/\b\d+(?:\.\d+)?\s?(?:g|kg|ml|l|pcs?|pack|packet)\b/ig,'').trim());
   const url='https://world.openfoodfacts.org/cgi/search.pl?search_terms='+q+'&search_simple=1&action=process&json=1&page_size=8&fields=product_name,image_front_url,image_url';
   const r=await fetch(url,{headers:{'Accept':'application/json'}});if(!r.ok) return null;const j=await r.json();const wanted=norm(name).split(' ').filter(x=>x.length>2);let best=null,score=0;
   for(const p of (j.products||[])){const pn=norm(p.product_name);if(!p.image_front_url&&!p.image_url)continue;const s=wanted.filter(w=>pn.includes(w)).length;if(s>score && s>=Math.min(2,tokens.length)){score=s;best=p;}}
   return best&&(score>=Math.min(2,wanted.length))?(best.image_front_url||best.image_url):null;
 }
 async function commons(name,cat){
   const q=encodeURIComponent(cleanQuery(name,cat));
   const url='https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch='+q+'&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url&iiurlwidth=420&format=json&origin=*';
   const r=await fetch(url);if(!r.ok)return null;const j=await r.json();const pages=Object.values(j.query?.pages||{});
   const tokens=norm(name).split(' ').filter(x=>x.length>2);let best=null,score=-1;
   for(const p of pages){const title=norm((p.title||'').replace(/^file /,''));if(!p.imageinfo?.[0]?.thumburl)continue;let s=tokens.filter(t=>title.includes(t)).length;if(/logo|icon|diagram|drawing|map|poster|label|packaging mockup/.test(title))s-=3;if(/photo|product|package|bottle|box/.test(title))s+=0.5;if(s>score && s>=Math.min(2,tokens.length)){score=s;best=p;}}
   return best?.imageinfo?.[0]?.thumburl||null;
 }
 async function resolve(img){
   const name=img.dataset.vbProductImage,cat=img.dataset.vbCategory||'';if(!name||img.dataset.vbResolved==='1')return;
   const key=norm(name)+'|'+cat;if(cache[key]){img.src=cache[key];img.dataset.vbResolved='1';return;}if(pending.has(key))return;pending.add(key);
   try{let url=null;if(cat==='kirana'||cat==='cosmetics') {try{url=await openFoodFacts(name);}catch(e){}}
     if(!url){try{url=await commons(name,cat);}catch(e){}}
     if(url){cache[key]=url;save();img.src=url;img.dataset.vbResolved='1';img.alt=name+' product photo';}
     else {img.dataset.vbPhotoMiss='1';}
   }finally{pending.delete(key);}
 }
 function scan(root){(root||document).querySelectorAll('img[data-vb-product-image]').forEach(img=>{if(img.dataset.vbResolved!=='1'&&img.dataset.vbPhotoMiss!=='1')resolve(img);});}
 window.vbResolveProductPhotos=scan;
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>scan());else scan();
 const mo=new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)scan(n);})));mo.observe(document.documentElement,{childList:true,subtree:true});
})();
