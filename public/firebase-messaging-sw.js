importScripts(
  "https://www.gstatic.com/firebasejs/12.1.0/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/12.1.0/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyCRqY7MLUALM7mPRUuYsdZoV7mcenW7j7Y",
  authDomain: "buysphere-5194b.firebaseapp.com",
  projectId: "buysphere-5194b",
  storageBucket: "buysphere-5194b.firebasestorage.app",
  messagingSenderId: "93158935444",
  appId: "1:93158935444:web:08afef5f943862ef6b9d81",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background Message:", payload);

  self.registration.showNotification(
    payload.notification.title,
    {
      body: payload.notification.body,
      icon: "/favicon.ico",
    }
  );
});