"use client";

import { useEffect, useRef, useState } from "react";
import { FiSend, FiX, FiCpu } from "react-icons/fi";
import axiosInstance from "@/lib/axios";
import { useFloatingWidget } from "@/context/FloatingWidgetContext";
import ReactMarkdown from "react-markdown";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

export default function AIAssistant() {
  const { activeWidget, setActiveWidget } = useFloatingWidget();
  const open = activeWidget === "ai";
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I'm the BUYSPHERE AI Assistant. How can I help you today?",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [messages, open]);

  const sendMessage = async (messageText?: string) => {
    const message = (messageText ?? text).trim();

    if (!message || loading) {
      return;
    }

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setText("");
    setLoading(true);

    try {
      const response = await axiosInstance.post("/ai/chat", {
        message,
      });

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        text:
          response.data?.response || "Sorry, I couldn't generate a response.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error("AI Assistant Error:", error);

      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        text:
          error?.response?.data?.message ||
          "Sorry, something went wrong. Please try again.",
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {open && (
        <div
          className={`fixed bottom-24 left-1/2 z-50 flex h-100 w-96 max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col overflow-hidden rounded-2xl border border-gray-700 bg-gray-950 shadow-2xl transition-all duration-200 sm:left-6 sm:translate-x-0 ${
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-2 scale-95 opacity-0"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-700 bg-gray-900 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-white">
                <FiCpu size={19} />
              </div>

              <div>
                <h2 className="font-semibold text-gray-100">BUYSPHERE AI</h2>

                <p className="text-xs text-gray-400">Shopping Assistant</p>
              </div>
            </div>

            <button
              onClick={() => setActiveWidget(null)}
              className="cursor-pointer rounded-lg p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-gray-950 p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                    message.role === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-800 text-gray-100"
                  }`}
                >
                  <div className="break-words text-sm">
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => (
                          <p className="mb-2 last:mb-0">{children}</p>
                        ),

                        strong: ({ children }) => (
                          <strong className="font-semibold text-white">
                            {children}
                          </strong>
                        ),

                        ol: ({ children }) => (
                          <ol className="mb-2 list-decimal space-y-1 pl-5">
                            {children}
                          </ol>
                        ),

                        ul: ({ children }) => (
                          <ul className="mb-2 list-disc space-y-1 pl-5">
                            {children}
                          </ul>
                        ),

                        li: ({ children }) => <li>{children}</li>,
                      }}
                    >
                      {message.text}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-gray-800 px-4 py-3 text-sm text-gray-400">
                  AI is thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {messages.length === 1 && !loading && (
            <div className="border-t border-gray-800 bg-gray-950 px-3 py-2">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => sendMessage("Show me cheap smartphones")}
                  className="rounded-full border border-gray-700 bg-gray-900 px-3 py-1.5 text-xs text-gray-300 transition hover:bg-gray-800"
                >
                  Cheap smartphones
                </button>

                <button
                  onClick={() => sendMessage("Show me laptops under $500")}
                  className="rounded-full border border-gray-700 bg-gray-900 px-3 py-1.5 text-xs text-gray-300 transition hover:bg-gray-800"
                >
                  Laptops under $500
                </button>

                <button
                  onClick={() => sendMessage("What is your return policy?")}
                  className="rounded-full border border-gray-700 bg-gray-900 px-3 py-1.5 text-xs text-gray-300 transition hover:bg-gray-800"
                >
                  Return policy
                </button>
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-gray-700 bg-gray-900 p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
                disabled={loading}
                placeholder="Ask me anything..."
                className="flex-1 rounded-xl border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-gray-100 outline-none placeholder:text-gray-500 focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              />

              <button
                onClick={() => sendMessage()}
                disabled={!text.trim() || loading}
                className="cursor-pointer rounded-xl bg-indigo-600 p-3 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-700"
              >
                <FiSend size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Assistant Button */}
      <div className="fixed bottom-6 left-6 z-50">
        <button
          onClick={() => setActiveWidget(open ? null : "ai")}
          className="flex h-12 w-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-xl ring-1 ring-gray-700 transition hover:from-pink-600 hover:to-purple-700 sm:w-auto sm:px-4"
        >
          {open ? <FiX size={20} /> : <FiCpu size={20} />}

          <span className="hidden text-sm font-medium sm:inline">
            AI Assistant
          </span>
        </button>
      </div>
    </>
  );
}
