"use client";

import { useEffect, useRef, useState } from "react";
import axiosInstance from "@/lib/axios";
import { FiArrowLeft, FiPlus, FiSearch } from "react-icons/fi";
import {
  markMessagesAsRead,
  sendMessage,
  subscribeToMessages,
  getUnreadCount,
  getAdminConversations,
} from "@/services/chat.service";

interface ChatUser {
  _id: string;
  name: string;
  email: string;
  image?: string;
}

interface Message {
  id: string;
  senderId: string;
  text: string;
  readBy: string[];
  createdAt?: any;
}

export default function AdminChatPage() {
  const [users, setUsers] = useState<ChatUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<ChatUser | null>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});

  const [showNewChat, setShowNewChat] = useState(false);
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState<ChatUser[]>([]);
  const [searching, setSearching] = useState(false);

  const conversationId = selectedUser ? `chat_${selectedUser._id}` : "";

  const fetchUsers = async () => {
    try {
      const conversations = await getAdminConversations();

      const userIds = conversations
        .map((conversation: any) =>
          conversation.participants?.find((id: string) => id !== "admin"),
        )
        .filter(Boolean);

      if (userIds.length === 0) {
        setUsers([]);
        setUnreadCounts({});
        return;
      }

      const response = await axiosInstance.get("/admin/chat", {
        params: {
          ids: userIds.join(","),
        },
      });

      setUsers(response.data.users);

      await fetchUnreadCounts(response.data.users);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchUnreadCounts = async (chatUsers: ChatUser[]) => {
    const counts: Record<string, number> = {};

    for (const user of chatUsers) {
      counts[user._id] = await getUnreadCount(`chat_${user._id}`, "admin");
    }

    setUnreadCounts(counts);
  };

  const searchUsers = async (value: string) => {
    setSearch(value);

    if (!value.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setSearching(true);

      const response = await axiosInstance.get("/admin/chat/search", {
        params: {
          q: value,
          page: 1,
          limit: 10,
        },
      });

      setSearchResults(response.data.users);
    } catch (error) {
      console.error(error);
    } finally {
      setSearching(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (!selectedUser) {
      setMessages([]);
      return;
    }

    const setupChat = async () => {
      await markMessagesAsRead(conversationId, "admin");
    };

    setupChat();

    const unsubscribe = subscribeToMessages(conversationId, setMessages);

    return unsubscribe;
  }, [selectedUser, conversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = async () => {
    if (!selectedUser || !text.trim()) {
      return;
    }

    try {
      await sendMessage(
        conversationId,
        "admin",
        ["admin", selectedUser._id],
        text.trim(),
      );

      setText("");

      await fetchUsers();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gray-950 shadow-2xl">
      <div className="flex h-[calc(100dvh-120px)] min-h-[500px] md:h-[calc(100vh-180px)]">
        {/* Customers List */}
        <div
          className={`h-full w-full overflow-y-auto border-r border-gray-800 bg-gray-900 md:w-80 ${
            selectedUser ? "hidden md:block" : "block"
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-gray-800 p-4 sm:p-5">
            <div>
              <h2 className="text-xl font-semibold text-white">Customers</h2>

              <p className="mt-1 text-sm text-gray-400">
                Select a customer to chat
              </p>
            </div>

            <button
              onClick={() => {
                setShowNewChat(true);
                setSearch("");
                setSearchResults([]);
              }}
              className="flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg bg-blue-600 px-2.5 py-2 text-sm font-medium text-white transition hover:bg-blue-700 sm:px-3"
            >
              <FiPlus size={15} />
              New Chat
            </button>
          </div>

          {showNewChat && (
            <div className="border-b border-gray-800 bg-gray-900 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold text-white">New Chat</h3>

                <button
                  onClick={() => {
                    setShowNewChat(false);
                    setSearch("");
                    setSearchResults([]);
                  }}
                  className="cursor-pointer text-sm text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
              </div>

              <div className="relative">
                <FiSearch
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => searchUsers(e.target.value)}
                  placeholder="Search by name or email..."
                  className="w-full rounded-lg border border-gray-700 bg-gray-800 py-2 pl-10 pr-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                />
              </div>

              {searching && (
                <p className="mt-3 text-center text-sm text-gray-400">
                  Searching...
                </p>
              )}

              {!searching && search.trim() && searchResults.length === 0 && (
                <p className="mt-3 text-center text-sm text-gray-400">
                  No users found
                </p>
              )}

              <div className="mt-3 space-y-1">
                {searchResults.map((user) => (
                  <button
                    key={user._id}
                    onClick={() => {
                      setSelectedUser(user);
                      setShowNewChat(false);
                      setSearch("");
                      setSearchResults([]);
                    }}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 text-left transition hover:bg-gray-800"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                      {user.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h4 className="font-medium text-white">{user.name}</h4>

                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {users.length === 0 ? (
            <div className="p-5 text-center text-sm text-gray-400">
              No customers found
            </div>
          ) : (
            users.map((user) => (
              <button
                key={user._id}
                onClick={() => {
                  if (selectedUser?._id === user._id) {
                    return;
                  }

                  setUnreadCounts((prev) => ({
                    ...prev,
                    [user._id]: 0,
                  }));

                  setSelectedUser(user);
                }}
                className={`flex w-full items-center gap-3 border-b border-gray-800 p-4 text-left transition cursor-pointer ${
                  selectedUser?._id === user._id
                    ? "bg-blue-600/20"
                    : "hover:bg-gray-800"
                }`}
              >
                {/* Avatar */}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                <div className="flex flex-1 items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{user.name}</h3>

                    <p className="text-sm text-gray-400">{user.email}</p>
                  </div>

                  {unreadCounts[user._id] > 0 && (
                    <div className="flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-2 text-xs font-bold text-white">
                      {unreadCounts[user._id]}
                    </div>
                  )}
                </div>
              </button>
            ))
          )}
        </div>

        {/* Conversation Area */}
        <div
          className={`flex flex-1 flex-col bg-gray-950 ${
            selectedUser ? "flex" : "hidden md:flex"
          }`}
        >
          {selectedUser ? (
            <>
              {/* Chat Header */}
              <div className="flex items-center gap-3 border-b border-gray-800 bg-gray-900 p-4">
                <button
                  onClick={() => setSelectedUser(null)}
                  className="rounded-lg p-2 text-white hover:bg-gray-800 md:hidden"
                >
                  <FiArrowLeft size={20} />
                </button>
                <h2 className="font-semibold text-white">
                  {selectedUser.name}
                </h2>

                <p className="text-sm text-gray-400">{selectedUser.email}</p>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-5">
                {messages.length === 0 ? (
                  <div className="flex h-full items-center justify-center text-gray-500">
                    Start conversation with {selectedUser.name}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.senderId === "admin"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                            message.senderId === "admin"
                              ? "bg-blue-600 text-white"
                              : "bg-gray-800 text-white"
                          }`}
                        >
                          <p className="text-sm break-words">{message.text}</p>

                          <div className="mt-1 flex items-center justify-end gap-1">
                            <p className="text-xs text-gray-400">
                              {message.createdAt?.toDate
                                ? message.createdAt
                                    .toDate()
                                    .toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })
                                : ""}
                            </p>

                            {message.senderId === "admin" && (
                              <span
                                className={`text-xs ${
                                  message.readBy?.includes(selectedUser._id)
                                    ? "text-blue-300"
                                    : "text-gray-400"
                                }`}
                              >
                                {message.readBy?.includes(selectedUser._id)
                                  ? "✓✓"
                                  : "✓"}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-800 bg-gray-900 p-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleSend();
                      }
                    }}
                    placeholder="Type a message..."
                    className="min-w-0 flex-1 rounded-xl border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
                  />

                  <button
                    onClick={handleSend}
                    className="shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-sm text-white transition hover:bg-blue-700 cursor-pointer"
                  >
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center">
              <p className="text-gray-500">
                Select a customer to start chatting
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
