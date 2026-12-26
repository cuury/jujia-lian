// 页面联网时总是取最新版，断网时用上次的版本；模型和小图按版本号缓存，第二次打开直接用
const V='4',C='jujia-v'+V,CORE=['./','manifest.webmanifest','icon-192.png','icon-512.png',...['three.min.js','human.js','human.json','skin.webp','cloth.webp','hair.webp','shoe.webp','eyes.webp','brow.webp','lash.webp','s0.webp','s1.webp','s2.webp','s3.webp','s4.webp','s5.webp'].map(f=>'human/'+f)];
const key=u=>u.origin===location.origin?u.origin+u.pathname:u.href;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(f=>fetch(f==='./'?f:f+'?v='+V,{cache:'reload'}).then(r=>{if(!r.ok)throw new Error(f);return c.put(key(new URL(f,location.href)),r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jujia-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
  const hit=()=>caches.open(C).then(c=>c.match(key(u))),put=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(key(u),y))}return x};
  e.respondWith(font||u.searchParams.get('v')===V?hit().then(m=>m||fetch(r).then(put)):fetch(r,{cache:'no-cache'}).then(put).catch(()=>hit().then(m=>m||(r.mode==='navigate'?caches.match(new URL('./',location.href).href):Response.error()))));
});
