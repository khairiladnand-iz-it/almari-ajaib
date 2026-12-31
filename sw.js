const K='almari-demo-5121c7cfd400',F=["./","manifest.webmanifest","ikon-512.png","ikon-192.png","ikon-180.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^almari-/.test(n)&&n!==K).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const s=self.registration.scope,u=e.request.url.split(/[?#]/)[0];if(e.request.method!='GET'||!u.startsWith(s)||e.request.mode=='navigate'&&u!=s&&u!=s+'index.html')return;e.respondWith(caches.open(K).then(c=>c.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
