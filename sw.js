// 联网时总是取最新版，断网时用上次的版本
const C='jujia-v3',CORE=['./','manifest.webmanifest','icon-192.png','icon-512.png',...['three.min.js','human.js','human.json','sprite.webp','skin.webp','cloth.webp','hair.webp','shoe.webp','eyes.webp','brow.webp','lash.webp'].map(f=>'human/'+f)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jujia-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
  const put=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
  e.respondWith(font?caches.match(r).then(m=>m||fetch(r).then(put)):fetch(r,{cache:'no-cache'}).then(put).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./'):Response.error()))));
});
