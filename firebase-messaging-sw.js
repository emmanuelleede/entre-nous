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

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Entre Nous";
  const options = {
    body: payload.notification?.body || "Une enveloppe a été déposée pour toi.",
    icon: "./icons/icon-192.png",
    tag: "entre-nous-envelope"
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("fetch", () => {});
