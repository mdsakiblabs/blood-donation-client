"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  MessageCircle,
  X,
  Send,
  LoaderCircle,
  HeartPulse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialMessage = {
  role: "assistant",
  content:
    "Hello! I'm BLOODLINE's AI assistant. Ask me anything about blood donation, donor eligibility, preparation, or aftercare.",
};

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([initialMessage]);
  const [isSending, setIsSending] = useState(false);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isSending]);

  const sendMessage = async (event) => {
    event?.preventDefault();

    const message = input.trim();

    if (!message || isSending) return;

    if (!API_URL) {
      setMessages((previous) => [
        ...previous,
        { role: "user", content: message },
        {
          role: "assistant",
          content: "Chatbot service is not configured. Please try again later.",
        },
      ]);
      setInput("");
      return;
    }

    setInput("");

    setMessages((previous) => [
      ...previous,
      { role: "user", content: message },
    ]);

    setIsSending(true);

    try {
      const response = await fetch(
        `${API_URL.replace(/\/+$/, "")}/api/chatbot`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to get a response.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: result.data.reply,
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            error.message || "Something went wrong. Please try again later.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {isOpen && (
        <section
          aria-label="BLOODLINE AI chatbot"
          className="fixed bottom-24 right-4 z-[100] flex h-[min(580px,calc(100dvh-8rem))] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-2xl sm:right-6"
        >
          {/* Header */}
          <header className="flex items-center justify-between bg-[#a91f45] px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-white/15">
                <HeartPulse size={22} />
              </div>

              <div>
                <h2 className="text-sm font-bold">BLOODLINE Assistant</h2>
                <p className="mt-0.5 text-xs text-white/75">
                  Ask about blood donation
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="rounded-lg p-2 transition hover:bg-white/15"
            >
              <X size={20} />
            </button>
          </header>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#faf8f8] p-4">
            {messages.map((message, index) => (
              <div
                key={`${index}-${message.role}`}
                className={`flex items-start gap-2.5 ${
                  message.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#a91f45]/10 text-[#a91f45]">
                    <Bot size={17} />
                  </div>
                )}

                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "rounded-tr-sm bg-[#a91f45] text-white"
                      : "rounded-tl-sm border border-gray-100 bg-white text-gray-700 shadow-sm"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {isSending && (
              <div className="flex items-center gap-2.5">
                <div className="flex size-8 items-center justify-center rounded-full bg-[#a91f45]/10 text-[#a91f45]">
                  <Bot size={17} />
                </div>

                <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-gray-100 bg-white px-4 py-3 text-xs text-gray-500 shadow-sm">
                  <LoaderCircle size={15} className="animate-spin" />
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Medical disclaimer */}
          <div className="border-t border-gray-100 bg-white px-4 py-2">
            <p className="text-center text-[10px] leading-relaxed text-gray-400">
              General information only. Consult a qualified healthcare
              professional for personal medical advice.
            </p>
          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex items-end gap-2 border-t border-gray-100 bg-white p-3"
          >
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask something about blood donation..."
              rows={1}
              maxLength={2000}
              disabled={isSending}
              className="max-h-28 min-h-11 flex-1 resize-none rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#a91f45] focus:bg-white disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#a91f45] text-white transition hover:bg-[#8f193a] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      {/* Floating Button */}
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
        className="fixed bottom-5 right-5 z-[100] flex size-14 items-center justify-center rounded-full bg-[#a91f45] text-white shadow-lg shadow-[#a91f45]/25 transition hover:scale-105 hover:bg-[#8f193a] sm:bottom-6 sm:right-6"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={25} />}
      </button>
    </>
  );
}
