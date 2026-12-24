"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { useChatOverlay } from "@/components/providers/ChatProvider";
import ChatUI from "@/components/ui/ChatUI";

export default function ChatOverlay() {
  const { isOpen, closeChat } = useChatOverlay();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeChat();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeChat]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chat with Christian"
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex transition-opacity duration-200 ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
    
      <div
        onClick={closeChat}
        aria-hidden="true"
        className="absolute inset-0 bg-[var(--background)]/75 backdrop-blur-sm"
      />

      <div
        className={`relative z-10 flex h-full w-full max-w-[440px] flex-col border-r border-[var(--border)] bg-[var(--background)] shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-transform duration-200 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <Image
              src="/images/gallery/cb.jpg"
              alt="Christian James Abendan"
              width={36}
              height={36}
              priority
              className="h-9 w-9 shrink-0 rounded-full border border-[var(--border)] object-cover"
            />
            <div className="flex flex-col min-w-0">
              <h2 className="text-sm font-semibold tracking-tight text-[var(--foreground)] truncate">
                Chat with Christian
              </h2>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] text-emerald-500">Active Now</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={closeChat}
            aria-label="Close chat overlay"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--muted)] transition-colors duration-150 hover:border-[var(--foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Conversation Body */}
        <div className="flex-1 overflow-hidden">
          <ChatUI />
        </div>
      </div>
    </div>
  );
}
