/* keeps the app working with no internet: the page loads from the phone, and updates when it can */
const V="trip-e7650f462b",CORE=["./","index.html","search.js","manifest.webmanifest","us.webp","us-face.webp","rubik.woff2","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
if(r.mode==="navigate"){e.respondWith(Promise.race([fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put("./",c));return res}),new Promise((_,no)=>setTimeout(no,4000))]).catch(()=>caches.match("./")));return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})))});
