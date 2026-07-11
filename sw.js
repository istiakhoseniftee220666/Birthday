self.addEventListener("install", event => {

event.waitUntil(

caches.open("birthday-v1")
.then(cache => {

return cache.addAll([
"./",
"./birthday.html",
"./manifest.json",
"./icon.png"
]);

})

);

});

self.addEventListener("fetch", event => {

event.respondWith(

caches.match(event.request)
.then(response => {

return response || fetch(event.request);

})

);

});