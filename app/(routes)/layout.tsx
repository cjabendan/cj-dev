"use client";

import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const getPageTitle = (path: string) => {
    if (path.includes("/experiences")) return "Experiences";
    if (path.includes("/tech")) return "Tech Stack";
    if (path.includes("/certifications")) return "Certifications";
    if (path.includes("/projects")) return "Projects";
    if (path.includes("/recommend")) return "Recommend";
    return "Page";
  };

  const getFallbackHref = (path: string) => {
    if (path.includes("/experiences")) return "/#experience";
    if (path.includes("/tech")) return "/#skills";
    if (path.includes("/certifications")) return "/#certs";
    if (path.includes("/projects")) return "/#projects";
    return "/";
  };

  return (
    <div className="min-h-screen lg:flex lg:justify-center">
      <Navbar />
      <div className="flex-1 min-w-0 flex flex-col max-w-[840px]">
        <main className="flex-1 px-5 sm:px-8 lg:px-12 py-10">
          <div className="mb-8 flex items-center gap-2 font-mono text-xs text-[var(--muted)]">
            <Link
              href={getFallbackHref(pathname)}
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[var(--foreground)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio</span>
            </Link>
            <span className="text-[var(--border-strong)]">/</span>
            <span className="font-medium text-[var(--foreground)]">{getPageTitle(pathname)}</span>
          </div>
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
