"use client";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function PagesLayout({ children }: { children: React.ReactNode }) {


  return (
    <div className="min-h-screen lg:flex lg:justify-center">
      <Navbar />
      <div className="flex-1 min-w-0 flex flex-col max-w-[840px]">
        <main className="flex-1 px-5 sm:px-8 lg:px-15 py-8 sm:py-14 lg:py-24 flex flex-col gap-8">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
