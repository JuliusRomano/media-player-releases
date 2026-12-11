// Serves lock-screen covers at real addresses (…/art/N.jpg). iPhones don't
// show lock-screen pictures the page makes itself, only ones with an address.
// The page puts each cover in the "lockart" cache; nothing leaves the phone.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (!new URL(e.request.url).pathname.includes("/art/")) return;
  e.respondWith(caches.open("lockart").then((c) => c.match(e.request.url)).then((r) => r || new Response("", { status: 404 })));
});
