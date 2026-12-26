/* Takes over from the app's old offline worker at this address. It only keeps the forwarding page, so an app installed from
   the old address still reaches the new one offline. It never touches saved progress or the app's own caches. */
var CACHE = "ascend-forward-1", PAGE = new URL("./index.html", self.location).href;
self.addEventListener("install", function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.add(new Request(PAGE, { cache: "reload" })); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.mode !== "navigate") return;
  e.respondWith(caches.open(CACHE).then(function (c) { return c.match(PAGE); }).then(function (hit) { return hit || fetch(e.request); }));
});
