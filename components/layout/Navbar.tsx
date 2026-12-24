"use client";

import { ArrowUpRight, Award, Briefcase, Cpu, FolderGit2, Mail, Menu, MessageSquare, User, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useChatOverlay } from "@/components/providers/ChatProvider";
import ThemeToggle from "@/components/ui/ThemeToggle";
import contactData from "@/data/contact.json";

const NAV_ITEMS = [
  { id: "about", label: "About", href: "/#about", icon: User },
  { id: "projects", label: "Projects", href: "/#projects", route: "/projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", href: "/#experience", route: "/experiences", icon: Briefcase },
  { id: "skills", label: "Tech Stack", href: "/#skills", route: "/tech", icon: Cpu },
  { id: "certs", label: "Certifications", href: "/#certs", route: "/certifications", icon: Award },
  { id: "contact", label: "Contact", href: "/#contact", icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();
  const { isOpen: isChatOpen, openChat } = useChatOverlay();
  const [activeId, setActiveId] = useState<string>("about");
  const emailContact = contactData.find((c) => c.platform === "Email");
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const mobileOpen = openForPath === pathname;

  // Track scroll for subtle mobile header elevation
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for active section on the home page
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );

    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isItemActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (pathname === "/") return activeId === item.id;
    return item.route ? pathname.startsWith(item.route) : false;
  };

  const activeLabel =
    NAV_ITEMS.find((item) => isItemActive(item))?.label ??
    (pathname.includes("/recommend") ? "Recommend" : "Portfolio");

  return (
    <>
      {/* MOBILE / TABLET DYNAMIC NAVBAR (< lg) */}
      <header
        className={`lg:hidden sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-md transition-shadow duration-200 ${
          isScrolled ? "shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.3)]" : ""
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[840px] items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/"
              onClick={() => setOpenForPath(null)}
              className="flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--foreground)] transition-opacity duration-150 hover:opacity-75 shrink-0"
            >
              <span className="hidden min-[380px]:inline">Christian Abendan</span>
            </Link>
            <span className="font-mono text-xs text-[var(--border-strong)]">/</span>
            <span className="font-mono text-xs text-[var(--muted)] truncate">{activeLabel}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setOpenForPath(null);
                openChat();
              }}
              aria-label="Open chat with Christian"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-[border-color,transform] duration-150 hover:border-[var(--foreground)] hover:bg-[var(--surface-hover)] cursor-pointer"
            >
              <MessageSquare className="h-3.5 w-3.5" />
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-all duration-150 hover:border-[var(--foreground)] hover:bg-[var(--surface-hover)] cursor-pointer"
            >
              {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Dynamic Expandable Mobile Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-[var(--border)] bg-[var(--background)] px-5 sm:px-8 py-4"
          >
            <ul className="mx-auto max-w-[840px] divide-y divide-[var(--border)]">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item);
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => {
                        setActiveId(item.id);
                        setOpenForPath(null);
                      }}
                      className={`flex items-center justify-between py-3 text-sm transition-colors duration-150 ${
                        active
                          ? "font-semibold text-[var(--foreground)]"
                          : "text-[var(--muted)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className={`h-4 w-4 ${active ? "text-[var(--foreground)]" : "text-[var(--muted-subtle)]"}`}
                        />
                        <span>{item.label}</span>
                      </span>
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-[var(--foreground)]" />}
                    </Link>
                  </li>
                );
              })}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setOpenForPath(null);
                    openChat();
                  }}
                  className="flex w-full items-center justify-between py-3 text-sm text-[var(--muted)] transition-colors duration-150 hover:text-[var(--foreground)] cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 text-[var(--muted-subtle)]" />
                    <span>Chat with Christian</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted-subtle)]" />
                </button>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {/* DESKTOP / WEB SIDEBAR (>= lg) */}
      <aside
        aria-label="Sidebar navigation"
        className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col lg:justify-between bg-transparent px-6 py-10"
      >
        <div className="flex flex-col gap-6">
          {/* Wordmark */}
          <Link href="/" className="group flex flex-col gap-1 pb-4 transition-opacity duration-150 hover:opacity-80">
            <span className="text-sm font-semibold tracking-tight text-[var(--foreground)]">Christian Abendan</span>
          </Link>

          {/* Vertical Navigation */}
          <nav aria-label="Primary" className="flex flex-col gap-4">
            <ul className="flex flex-col gap-1 border-b border-[var(--border)] pb-4">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item);
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setActiveId(item.id)}
                      className={`group flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-transform duration-150 ${
                        active
                          ? "bg-[var(--foreground)] font-medium text-[var(--background)]"
                          : "text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={`h-3.5 w-3.5 ${
                            active ? "opacity-90" : "text-[var(--muted-subtle)] group-hover:text-[var(--foreground)]"
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>
                      {active && <span className="h-1 w-1 rounded-full bg-[var(--background)]" />}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <ul className="flex flex-col gap-1 border-b border-[var(--border)] pb-4">
              <li>
                <button
                  type="button"
                  onClick={openChat}
                  className={`group flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs transition-transform duration-150 cursor-pointer ${
                    isChatOpen
                      ? "bg-[var(--foreground)] font-medium text-[var(--background)]"
                      : "text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <MessageSquare
                      className={`h-3.5 w-3.5 ${
                        isChatOpen ? "opacity-90" : "text-[var(--muted-subtle)] group-hover:text-[var(--foreground)]"
                      }`}
                    />
                    <span>Chat with CJ</span>
                  </span>
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-5">
          <a
            href="/assets/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--foreground)] hover:bg-[var(--surface-hover)]"
          >
            <span>View Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" />
          </a>
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-[11px] text-[var(--muted-subtle)]">Theme</span>
            <ThemeToggle />
          </div>

          {emailContact && (
            <div className="space-y-2 border-t border-[var(--border)] pt-4 px-1">
              <p className="text-[11px] leading-relaxed text-[var(--muted-subtle)]">
                Have a project in mind? Reach out to me at
              </p>
              <a
                href={emailContact.link}
                className="block truncate font-mono text-[11px] text-[var(--foreground)] transition-opacity duration-150 hover:opacity-75"
              >
                {emailContact.subLabel}
              </a>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
