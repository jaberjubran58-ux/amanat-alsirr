const SW_VERSION='amanat-alsirr-v4-20261226';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('push',e=>{
  let d={};try{d=e.data.json();}catch{}
  e.waitUntil(self.registration.showNotification(d.title||'أمانة السر',{
    body:d.body||'إشعار جديد',icon:'icon.png',badge:'icon.png',vibrate:[200,100,200],tag:'sec-msg',renotify:true}));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'));});
