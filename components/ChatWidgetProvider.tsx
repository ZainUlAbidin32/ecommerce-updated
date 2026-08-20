"use client";

import { useAuth } from "@/context/AuthContext";
import ChatWidget from "./ChatWidget";

export default function ChatWidgetProvider() {
  const { isLoggedIn, user } = useAuth();

  if (!isLoggedIn || !user || user.role !== "user") {
    return null;
  }

  return <ChatWidget />;
}