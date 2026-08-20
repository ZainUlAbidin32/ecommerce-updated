"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiMessageCircle } from "react-icons/fi";
import { getUnreadCount, getAdminConversations, subscribeToMessages, getUnreadCountFromMessages } from "@/services/chat.service";

export default function AdminChatBell({
  className = "",
}: {
  className?: string;
}) {
  const [totalUnread, setTotalUnread] = useState(0);

  useEffect(() => {
  const unsubscribes: (() => void)[] = [];
  let mounted = true;

  const loadUnreadMessages = async () => {
    try {
      const conversations = await getAdminConversations();

      const userIds = conversations
        .map((conversation: any) =>
          conversation.participants?.find(
            (id: string) => id !== "admin",
          ),
        )
        .filter(Boolean);

      const unreadCounts: Record<string, number> = {};

      const updateTotal = () => {
        if (mounted) {
          const total = Object.values(unreadCounts).reduce(
            (sum, count) => sum + count,
            0,
          );

          setTotalUnread(total);
        }
      };

      for (const userId of userIds) {
        const unsubscribe = subscribeToMessages(
          `chat_${userId}`,
          (messages) => {
            unreadCounts[userId] = getUnreadCountFromMessages(
              messages,
              "admin",
            );

            updateTotal();
          },
        );

        unsubscribes.push(unsubscribe);
      }
    } catch (error) {
      console.error(error);
    }
  };

  loadUnreadMessages();

  return () => {
    mounted = false;
    unsubscribes.forEach((unsubscribe) => unsubscribe());
  };
}, []);

  return (
    <Link
      href="/admin/chat"
      className={`relative rounded-lg p-2 transition ${className}`}
    >
      <FiMessageCircle size={22} />

      {totalUnread > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
          {totalUnread}
        </span>
      )}
    </Link>
  );
}
