// service worker ขั้นต่ำ ให้ติดตั้งเป็นแอปได้ (ไม่เก็บแคช ข้อมูลส่งตรงทุกครั้ง)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
