"use client";

import { MessageSquareMoreIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import ChatUI from "./ChatUI";

export default function BotWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="fixed z-[100] bottom-4 right-4 flex items-center gap-2 rounded-full border border-[var(--foreground)] bg-[var(--foreground)] px-4 sm:px-5 py-2.5 text-[var(--background)] shadow-sm transition-all duration-150 hover:opacity-90 cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <MessageSquareMoreIcon size={16} className="animate-wiggle" />
        <span className="text-xs sm:text-sm font-medium">Chat with Christian</span>
      </button>

      {/* Chat UI Container */}
      <div
        className={`fixed z-[100] bottom-18 right-4 flex h-[620px] max-h-[70vh] w-[calc(100vw-32px)] sm:w-96 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] shadow-lg transition-all duration-200 ${
          isOpen
            ? "opacity-100 scale-100 pointer-events-auto flex"
            : "opacity-0 scale-95 pointer-events-none hidden"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--foreground)]">
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/gallery/cb.jpg"
              alt="Christian James Abendan"
              width={40}
              height={40}
              priority
              className="h-9 w-9 rounded-full border border-[var(--border)] object-cover"
            />
            <div className="flex flex-col">
              <h3 className="text-sm font-semibold tracking-tight">Chat with Christian</h3>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] text-emerald-500">Active Now</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="rounded-full p-1.5 text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)] cursor-pointer"
            aria-label="Close chat"
          >
            <XIcon size={16} />
          </button>
        </div>
        <div className="flex-1 overflow-hidden">
          <ChatUI />
        </div>
      </div>
    </>
  );
}
