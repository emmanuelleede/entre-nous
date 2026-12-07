importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyD8jBkjNF7nQ-DNVbLraCacSLBUhl6EqoI",
  authDomain: "entre-nous-a8e6c.firebaseapp.com",
  projectId: "entre-nous-a8e6c",
  storageBucket: "entre-nous-a8e6c.firebasestorage.app",
  messagingSenderId: "1095047380454",
  appId: "1:1095047380454:web:28fbad01d269564fff2a27"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  // Si le payload contient déjà un bloc "notification", le navigateur l'affiche nativement :
  // on évite ainsi d'afficher une double notification.
  if (payload && payload.notification) {
    return;
  }

  const data = (payload && payload.data) || {};
  const title = data.title || "Entre Nous";
  const body = data.body || "Nouvelle enveloppe déposée pour toi.";
  const scopeUrl = self.registration.scope || "./";

  return self.registration.showNotification(title, {
    body: body,
    icon: new URL("icons/icon-192.png?v=2", scopeUrl).href,
    badge: new URL("icons/badge-96.png?v=2", scopeUrl).href,
    tag: "entre-nous-enveloppe",
    renotify: true,
    data: { url: scopeUrl }
  });
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || self.registration.scope || "./";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (clientList) {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
