"use client";

import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiSend, FiX } from "react-icons/fi";
import { useAuth } from "@/context/AuthContext";
import {
  getUnreadCount,
  markMessagesAsRead,
  sendMessage,
  subscribeToMessages,
} from "@/services/chat.service";
import { useFloatingWidget } from "@/context/FloatingWidgetContext";

interface Message {
  id: string;
  senderId: string;
  text: string;
  readBy: string[];
  createdAt?: any;
}

export default function ChatWidget() {
  const { activeWidget, setActiveWidget } = useFloatingWidget();
  const open = activeWidget === "chat";
  const { user } = useAuth();

  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [unreadCount, setUnreadCount] = useState(0);

  const conversationId = user ? `chat_${user._id}` : "";
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
  if (!user) {
    return;
  }

  const unsubscribe = subscribeToMessages(
    conversationId,
    async (messages) => {
      setMessages(messages);

      if (open) {
        setUnreadCount(0);
        return;
      }

      const count = await getUnreadCount(
        conversationId,
        user._id,
      );

      setUnreadCount(count);
    },
  );

  return unsubscribe;
}, [conversationId, user, open]);

  useEffect(() => {
    if (!open || !user) {
      return;
    }

    const markRead = async () => {
  setUnreadCount(0);

  await markMessagesAsRead(conversationId, user._id);
};

    markRead();
  }, [open, conversationId, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = async () => {
    if (!user || !text.trim()) {
      return;
    }

    try {
      await sendMessage(
        conversationId,
        user._id,
        [user._id, "admin"],
        text.trim(),
      );

      setText("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      {open && (
        <div
          className={`fixed bottom-24 left-1/2 z-50 flex h-100 w-96 max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-200 sm:left-auto sm:right-6 sm:translate-x-0 ${
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-2 scale-95 opacity-0"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b bg-blue-600 px-4 py-3">
            <h2 className="font-semibold text-white">Customer Support</h2>

            <button
              onClick={() => setActiveWidget(null)}
              className="cursor-pointer rounded-lg p-2 text-white transition hover:bg-blue-700"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4">
            {messages.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-gray-500">
                Start a conversation with our support team.
              </div>
            ) : (
              <>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.senderId === user?._id
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                        message.senderId === user?._id
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-900 shadow"
                      }`}
                    >
                      <p className="break-words text-sm">{message.text}</p>

                      <div className="mt-1 flex items-center justify-end gap-1">
                        <p
                          className={`text-[11px] ${
                            message.senderId === user?._id
                              ? "text-blue-100"
                              : "text-gray-400"
                          }`}
                        >
                          {message.createdAt?.toDate
                            ? message.createdAt
                                .toDate()
                                .toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })
                            : ""}
                        </p>

                        {message.senderId === user?._id && (
                          <span
                            className={`text-[11px] ${
                              message.readBy?.includes("admin")
                                ? "text-blue-200"
                                : "text-blue-100"
                            }`}
                          >
                            {message.readBy?.includes("admin") ? "✓✓" : "✓"}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input */}
          <div className="border-t bg-white p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && text.trim()) {
                    handleSend();
                  }
                }}
                placeholder="Type a message..."
                className="flex-1 rounded-xl border border-gray-300 px-4 py-2 text-sm text-gray-900 outline-none placeholder:text-gray-500 focus:border-blue-500"
              />

              <button
                onClick={handleSend}
                disabled={!text.trim()}
                className="cursor-pointer rounded-xl bg-blue-600 p-3 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                <FiSend size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setActiveWidget(open ? null : "chat")}
          className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white shadow-xl transition hover:bg-blue-700"
        >
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
              {unreadCount}
            </span>
          )}

          <FiMessageCircle size={24} />
        </button>
      </div>
    </>
  );
}
