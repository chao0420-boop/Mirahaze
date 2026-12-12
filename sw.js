// Mirahaze offline cache: everything the game needs is stored on the first visit, then the game always starts from the
// cache (instantly, with or without a connection) and quietly fetches any newer version for the next launch.
var C='mirahaze-v47',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(u){return new Request(u,{cache:'reload'});}));}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  var nav=q.mode==='navigate';
  e.respondWith(caches.open(C).then(function(c){
    var key=nav?'index.html':q;
    return c.match(key,{ignoreSearch:true}).then(function(hit){
      var net=fetch(q).then(function(r){if(r&&r.ok&&r.type==='basic')c.put(key,r.clone());return r;}).catch(function(){return null;});
      if(hit){e.waitUntil(net);return hit;}
      return net.then(function(r){return r||c.match('index.html').then(function(x){return x||Response.error();});});});}));});
