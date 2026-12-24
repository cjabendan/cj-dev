"use client";

import { SendIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

interface Message {
  id: string;
  role: "user" | "model";
  text: string;
}

export default function ChatUI() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "model",
      text: "Hi there! Thanks for checking out my portfolio. Feel free to ask me anything about web and mobile development, or my experiences in UI/UX designing. Let me know how I can help!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const MAX_CHAR_LIMIT = 500;
  const messageCount = messages.length;

  useEffect(() => {
    if (messageCount > 0) {
      scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messageCount]);

  const appendMessage = (role: Message["role"], text: string) => {
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role, text }]);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || input.length > MAX_CHAR_LIMIT || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    appendMessage("user", userMessage);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          chatHistory: messages.slice(1).map(({ role, text }) => ({ role, text })),
        }),
      });

      const data = await response.json();

      if (response.status === 429) {
        appendMessage("model", "You are sending messages too fast. Please wait a moment!");
      } else if (data.reply) {
        appendMessage("model", data.reply);
      } else {
        appendMessage("model", "Something went wrong. Please try again!");
      }
    } catch (error) {
      console.error(error);
      appendMessage("model", "Failed to connect to the assistant server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[var(--background)] text-[var(--foreground)] font-sans">
      {/* Scrollable Message History Pane */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm scrollbar-none">
        {messages.map((msg) => (
          <div key={msg.id} className="flex items-start gap-2.5">
            {msg.role === "model" && (
              <Image
                src="/images/gallery/cb.jpg"
                alt="CJ"
                width={32}
                height={32}
                priority
                className="h-7 w-7 shrink-0 rounded-full border border-[var(--border)] object-cover"
              />
            )}
            <div className={`flex flex-col ${msg.role === "user" ? "w-full items-end" : "max-w-[85%]"}`}>
              {msg.role === "model" && (
                <span className="mb-1 pl-0.5 font-mono text-[11px] text-[var(--muted-foreground)]">Christian</span>
              )}
              <div
                className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed break-words ${
                  msg.role === "user"
                    ? "max-w-[85%] bg-[var(--foreground)] text-[var(--background)]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
                }`}
              >
                {msg.role === "model" ? (
                  <ReactMarkdown
                    components={{
                      a: ({ href, children }) => {
                        const isMailto = href?.startsWith("mailto:");
                        return (
                          <a
                            href={href}
                            target={isMailto ? undefined : "_blank"}
                            rel={isMailto ? undefined : "noopener noreferrer"}
                            className="font-medium underline underline-offset-2 text-[var(--foreground)] hover:opacity-75 transition-opacity"
                          >
                            {children}
                          </a>
                        );
                      },
                      p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                      ul: ({ children }) => <ul className="list-disc pl-4 mb-2 last:mb-0 space-y-1">{children}</ul>,
                      ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 last:mb-0 space-y-1">{children}</ol>,
                      strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                    }}
                  >
                    {msg.text}
                  </ReactMarkdown>
                ) : (
                  msg.text
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Typing state */}
        {isLoading && (
          <div className="flex items-center gap-2.5 pl-0.5">
            <Image
              src="/images/gallery/cb.jpg"
              alt="CJ"
              width={28}
              height={28}
              loading="lazy"
              className="h-7 w-7 shrink-0 rounded-full border border-[var(--border)] object-cover opacity-60"
            />
            <span className="font-mono text-xs text-[var(--muted-subtle)] animate-pulse">Typing...</span>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Form Input */}
      <form
        onSubmit={handleSendMessage}
        className="flex flex-col gap-2 border-t border-[var(--border)] bg-[var(--surface)] p-4"
      >
        <div className="flex items-stretch gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={MAX_CHAR_LIMIT}
            placeholder="Ask me anything..."
            disabled={isLoading}
            className="flex-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm text-[var(--foreground)] placeholder-[var(--muted-subtle)] focus:border-[var(--foreground)] focus:outline-hidden disabled:opacity-40"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim() || input.length > MAX_CHAR_LIMIT}
            className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-4 text-[var(--background)] transition-opacity duration-150 hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-25 cursor-pointer"
            aria-label="Send message"
          >
            <SendIcon size={14} />
          </button>
        </div>

        <div className="flex items-center justify-between px-1 font-mono text-[11px] text-[var(--muted-subtle)]">
          <span>Powered by Groq</span>
          <span className={input.length >= MAX_CHAR_LIMIT ? "font-semibold text-[var(--foreground)]" : ""}>
            {input.length}/{MAX_CHAR_LIMIT}
          </span>
        </div>
      </form>
    </div>
  );
}
