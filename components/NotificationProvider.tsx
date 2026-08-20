"use client";

import { ReactNode, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { getFCMToken } from "@/lib/firebase-messaging";
import axiosInstance from "@/lib/axios";

interface Props {
  children: ReactNode;
}

export default function NotificationProvider({ children }: Props) {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      console.log("No logged-in user. Skipping notifications.");
      return;
    }

    async function setupNotifications() {
      try {
        if ("serviceWorker" in navigator) {
          await navigator.serviceWorker.register("/firebase-messaging-sw.js");
          console.log("Service Worker registered");
          const token = await getFCMToken();
          if (!token) return;
          await axiosInstance.post("/notifications/register", {
            token,
          });
          console.log("FCM token saved successfully");
        }
      } catch (error) {
        console.error("Notification setup failed:", error);
      }
    }

    setupNotifications();
  }, [user, loading]);

  return <>{children}</>;
}
