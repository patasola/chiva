const V='chiva-df1f50d0',BASE=["./", "index.html", "audio.json", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"],AUDIO=["audio/f.mp3", "audio/g.mp3", "audio/h.mp3", "audio/i.mp3", "audio/w00.mp3", "audio/w01.mp3", "audio/w02.mp3", "audio/w03.mp3", "audio/w04.mp3", "audio/w05.mp3", "audio/w06.mp3", "audio/w07.mp3", "audio/w08.mp3", "audio/w09.mp3", "audio/w10.mp3", "audio/w11.mp3", "audio/w12.mp3", "audio/w13.mp3", "audio/w14.mp3", "audio/w15.mp3", "audio/w16.mp3", "audio/w17.mp3", "audio/w18.mp3"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(BASE.concat(AUDIO))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('chiva-')&&x!==V&&x!=='chiva-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open('chiva-fonts').then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r}))));return}
  if(u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(m=>m||fetch(e.request))))});
