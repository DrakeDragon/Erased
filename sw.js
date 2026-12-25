// Lets the game open offline. Always tries the network first, so updates show up right away.
const CACHE='erased-4b1eb1d606';
const FILES=['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'audio.js', 'builds.js', 'data.js', 'draw.js', 'game.js', 'mech.js', 'meta.js', 'modes.js', 'moves.js', 'share.js', 'story.js', 'style.js', 'title.js', 'tree.js', 'ui.js', 'ults.js', 'arsenal.js', 'pets.js', 'ui2.js', 'expand.js', 'look.css', 'body.woff2', 'bold.woff2', 'marker.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('erased-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
