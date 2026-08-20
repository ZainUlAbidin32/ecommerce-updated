import {
  getMessaging,
  getToken,
  isSupported,
  onMessage,
} from "firebase/messaging";
import app from "./firebase";

let messaging: ReturnType<typeof getMessaging> | null = null;

export async function getFirebaseMessaging() {
  const supported = await isSupported();

  if (!supported) {
    return null;
  }

  if (!messaging) {
  messaging = getMessaging(app);

  onMessage(messaging, (payload) => {
  console.log("Foreground Message:", payload);

  if (Notification.permission === "granted") {
    new Notification(payload.notification?.title || "Notification", {
      body: payload.notification?.body,
      icon: "/favicon.ico",
    });
  }
});
}

  return messaging;
}

export async function getFCMToken() {
  const messaging = await getFirebaseMessaging();

  if (!messaging) {
    console.log("Firebase Messaging is not supported.");
    return null;
  }

  const permission = await Notification.requestPermission();

  if (permission !== "granted") {
    console.log("Notification permission denied.");
    return null;
  }

  const token = await getToken(messaging, {
    vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
  });

  console.log("FCM Token:", token);

  return token;
}