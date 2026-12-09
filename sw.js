// Every cached asset must match the exact release bytes. No API or auth traffic.
const VERSION='fincalc-shell-v0.9.1-1';
const HASHES=/* RELEASE_HASHES */{"advanced.js":"679c858426b3f8a3392a9857b24a4a8a55170ef8b5f780c32d2e3d09f6cd0d99","app.js":"f3e0a4120e2e1151d679e106ee4a2c83cfe372fb9c877523c099108ec5bbdd17","calc.js":"f287a5b9cf92af99e2d8ad083b302179a7f4e8f49ba4199fa2ad7e902f4cb778","commercial.js":"58b59d3d570e231ce9cd039520b7658ecdb0eabba2b411c582ff7b0c6324641b","finance.js":"9f14bd2363c665083a41326c0c7ad783ab3822c223fdf566ed23f837d8f9fa4e","i18n-ar.js":"ff008948c9e63f3c252b4a5c4c25c20bba02ecda75effff9946aa7a2a76002b5","i18n-de.js":"4b9ae39e085bdeb23916687239482ee47929c01beff24b7ceddfeeed2cc0876b","i18n-es.js":"9f9f9a00c20f43a749ef2ea21a3024e6a20cbbb7ebf46503c4c9b331ea3ae22f","i18n-fr.js":"d27d494484b58953799528d6cf53511ede49c19280db19a6e03d669219567d26","i18n-hi.js":"def7da0e74879357d390b21fa92cf6910602c348a32cf302cca48fcce69486f1","i18n-it.js":"b792a3d27f90ccb07dab9155606552f9411782600da3b51a3fcad36a02381113","i18n-ja.js":"6fd17e68fcc4b8432d6b124b8b573f0e66c7774017a580c1e06f76b778089a2d","i18n-ko.js":"30524ae3d88a76d0eacdd44d315b291c8da3cdc6b8ba062fad11c5d19367e765","i18n-ru.js":"4293c0362364e73cf04499fb31657c7b0cf756cfa7f2742cfdc4439eb062252b","i18n-zh.js":"8ca5d369250aca7db210740bfd362de0005b055d8adbe9f41602a133920ee66d","i18n.js":"2b9bd0c369a7179e322c347a84ecae3c535fb74f07e3fd7f08c9f6ffc36a504e","icon-any-192.png":"3278d8806f5bba55c6e00dc70aec9bad63fd84abcbecd17e4190a27f689eeb6e","icon-any-512.png":"e51b8bd75f36a943578b522b09091ea4f3c3b9b6c1fb1947b4ff2c01d8888c59","icon-maskable-192.png":"e9fad8d6dc662a93e9ee87f7a11c8df9832be6793253615d46547a0889363c9d","icon-maskable-512.png":"571f40c999fd559c849927edd2f7c571287d408a0c741c11878dae407262cecd","index.html":"6e94406a5a23ec8ed452b08c3573f9e171eca3d77c5763223976a8ad1171eaf0","ipca.js":"7e6fe9c165a3ed3207724978a58478514d9e5150310e3152acccb4dc239eebde","locale.js":"fbca8a0c22b24cf027ca8f3ea0d394faba7b677d42c95d96fdaae3f75c9ff384","logo.svg":"2b2a075ace461d501eab9093b484118dbc8fd166db0738c470288d78a92e9b7a","manifest.webmanifest":"f1d6191814e9a8930deafdf057eb14fc23509a641d48762d37c818a472201295","numeric.js":"84724fafcda9ad0f17cf8655d6987d30f6e5d0cf8480e2a8e15cd958efdbc573","plan.js":"ca037bb867013e680c97bf70a5202114413761446ce8faf59933a6367ed1d236","precision.js":"0a3ca08f0b94e73e2dc32c63449143cab14990b8e9064457ba51f4f0cf931912","pwa.js":"47ce127656b33065a12f980c7ab956f239f628cf061d8d66b9cabce8ccb82ba6","regional.js":"888f69fc4a1fb0cb06dd220e2cc001438e11b0d9822795a563793fcac4758243","settings.js":"51a28eb589c714b9bd04c3493e42557e0f88bf5717bf6a6e1d839d9d181b7313","storage.js":"b10ec3b9b711c1bd8275bf0d140ce7f12a97beb2b3fb48afe415c4a7d7719fa7","style.css":"75c7ce49834f2a90e3bd0c79d74b85445c9ac6ce05bc6efdb05a277440592a45"};
const FILES=Object.keys(HASHES);
const url=f=>new URL(f,self.registration.scope).href;
const paths=new Map(FILES.map(f=>[url(f),f]));
async function verified(f){
 const r=await fetch(url(f),{cache:'reload',redirect:'error',credentials:'same-origin'});
 if(!r.ok||r.type==='opaque')throw Error('Precache '+f);
 const type=r.headers.get('content-type')||'';
 if(f.endsWith('.js')&&!/javascript|ecmascript/.test(type)||f.endsWith('.css')&&!type.includes('text/css')||f.endsWith('.png')&&!type.includes('image/png')||f.endsWith('.webmanifest')&&!/json|manifest/.test(type)||f.endsWith('.svg')&&!type.includes('image/svg+xml')||f.endsWith('.html')&&!type.includes('text/html'))throw Error('Unexpected type '+f);
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await r.clone().arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('');
 if(hash!==HASHES[f])throw Error('Release mismatch '+f);
 return r;
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 try{for(const f of FILES)await cache.put(url(f),await verified(f))}
 catch(e){await caches.delete(VERSION);throw e}
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==VERSION&&(k.startsWith('fincalc-shell-')||k.startsWith('fincalc-v04-')))await caches.delete(k);
 await self.clients.claim();
})()));
async function serve(f){
 const c=await caches.open(VERSION),hit=await c.match(url(f));if(hit)return hit;
 try{const r=await verified(f);await c.put(url(f),r.clone());return r}
 catch{return new Response('Simvyo: cached release unavailable. Reopen when online.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
}
// No skipWaiting: preserve the old release until all old tabs close.
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==self.location.origin)return;
 if(r.mode==='navigate'&&(u.href===url('')||u.href===url('index.html')||u.pathname===new URL(self.registration.scope).pathname)){e.respondWith(serve('index.html'));return}
 if(paths.has(u.href))e.respondWith(serve(paths.get(u.href)));
});
