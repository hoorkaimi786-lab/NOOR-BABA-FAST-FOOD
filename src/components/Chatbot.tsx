"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface Message {
  role: "user" | "assistant";
  text: string;
  time: string;
}

function parseMessageText(text: string) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts: Array<{ type: "text" | "url"; value: string }> = [];
  let lastIndex = 0;

  let match;
  while ((match = urlRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: "text", value: text.slice(lastIndex, match.index) });
    }
    parts.push({ type: "url", value: match[0] });
    lastIndex = urlRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push({ type: "text", value: text.slice(lastIndex) });
  }

  return parts.length > 0 ? parts : [{ type: "text", value: text }];
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Assalam o Alaikum! 🍕 Welcome to NOOR BABA Fast Food!\n\n⏰ Open Daily: 4 PM - 4 AM\n📍 7G-Road, Khatri Mohallah, Khipro, Sindh\n\nI can help you with:\n🍕 Menu & Prices\n🔥 Deals\n📍 Location\n\nHow can I help you?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const sendMessage = async (text?: string) => {
    const msgText = text || input.trim();
    if (!msgText || isLoading) return;

    const userMsg: Message = {
      role: "user",
      text: msgText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      if (!res.ok) throw new Error("API error");

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || "Sorry, I didn't understand that. Try typing 'menu' or 'pizza'! 🍕",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Oops! Something went wrong. Please try again or call us at 0300-2698388 🍟",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickReplies = [
    { label: "🍕 Pizza", text: "pizza" },
    { label: "🫕 Handi", text: "handi" },
    { label: "📋 Menu", text: "menu" },
    { label: "🔥 Deals", text: "deals" },
    { label: "📍 Location", text: "location" },
    { label: "⏰ Timings", text: "timings" },
    { label: "📞 Order", text: "order" },
  ];

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 hover:scale-110 ${
          isOpen
            ? "bg-gray-800 rotate-90"
            : "bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 animate-pulse-glow ring-4 ring-blue-300/30"
        }`}
      >
        <span className="text-3xl text-white transition-transform duration-300">
          {isOpen ? "✕" : "💬"}
        </span>
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] rounded-3xl shadow-2xl overflow-hidden flex flex-col transition-all duration-500 origin-bottom-right ${
          isOpen
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-90 opacity-0 translate-y-4 pointer-events-none"
        }`}
        style={{ height: "min(580px, calc(100vh - 140px))", border: "1px solid rgba(59,130,246,0.15)" }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 p-4 flex items-center gap-3 shrink-0">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-2xl shadow-lg">
              🍕
            </div>
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-blue-500 shadow-lg animate-pulse"></div>
          </div>
          <div className="flex-1">
            <h3 className="text-white font-extrabold text-base tracking-wide" style={{ fontFamily: "'Poppins', sans-serif" }}>
              NOOR BABA FAST FOOD
            </h3>
            <p className="text-green-200 text-xs font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block animate-pulse"></span>
              Open Daily 4 PM - 4 AM
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 chatbot-scroll" style={{ background: "linear-gradient(180deg, #fefefe 0%, #f8f8f8 100%)" }}>
          {messages.map((msg, i) => {
            const parsedParts = parseMessageText(msg.text);
            return (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-chat-in`}
              >
                <div
                  className={`max-w-[82%] ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl rounded-br-md shadow-lg"
                      : "bg-white text-gray-800 rounded-2xl rounded-bl-md shadow-sm"
                  } px-4 py-3`}
                  style={msg.role === "assistant" ? { border: "1px solid #f0f0f0" } : undefined}
                >
                  <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {parsedParts.map((part, j) =>
                      part.type === "url" ? (
                        <a
                          key={j}
                          href={part.value}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`underline font-medium break-all ${
                            msg.role === "user" ? "text-yellow-200 hover:text-yellow-100" : "text-blue-500 hover:text-blue-600"
                          }`}
                        >
                          {part.value}
                        </a>
                      ) : (
                        <span key={j}>{part.value}</span>
                      )
                    )}
                  </div>
                  <p
                    className={`text-[10px] mt-1.5 ${
                      msg.role === "user" ? "text-white/50" : "text-gray-400"
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start animate-chat-in">
              <div className="bg-white rounded-2xl rounded-bl-md shadow-sm px-4 py-3" style={{ border: "1px solid #f0f0f0" }}>
                <div className="flex gap-1.5 items-center">
                  <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                  <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                  <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        {messages.length <= 2 && (
          <div className="px-3 py-2.5 bg-white border-t border-gray-100 flex gap-2 overflow-x-auto shrink-0">
            {quickReplies.map((reply) => (
              <button
                key={reply.label}
                onClick={() => sendMessage(reply.text)}
                className="shrink-0 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-2 rounded-full border border-blue-200 transition-all hover:scale-105"
              >
                {reply.label}
              </button>
            ))}
          </div>
        )}

        {/* Input Area */}
        <div className="bg-white p-3 border-t border-gray-100 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type pizza, handi, menu..."
              className="flex-1 bg-gray-100 rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 focus:bg-white transition-all"
              disabled={isLoading}
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center transition-all hover:scale-110 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
