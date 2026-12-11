// 옛 커피 앱의 서비스 워커를 끄는 워커. 브라우저가 업데이트를 확인하며 이 파일을 받으면
// 캐시를 지우고 스스로 등록을 풀고, 열려 있던 창을 다시 불러 넘김 페이지(index.html)를 보이게 한다.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('mcr-') === 0; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (cs) { cs.forEach(function (c) { c.navigate(c.url); }); }),
  );
});
