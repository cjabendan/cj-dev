"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import galleryData from "@/data/gallery.json";
import ScrollButton from "../ui/ScrollButton";
import Skeleton from "../ui/Skeleton";

const SORTED_GALLERY = [...galleryData].sort((a, b) => b.id - a.id);

export default function PersonalGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -scrollRef.current.clientWidth : scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative py-12 sm:py-14 overflow-hidden">
      <div className="mb-7 flex items-baseline gap-3">
        <span className="font-mono text-xs text-[var(--muted-subtle)]">07</span>
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Personal Gallery
        </h2>
      </div>

      <div className="relative w-full">
        <ScrollButton direction="left" onClick={() => handleScroll("left")} className="hidden md:flex" />
        <ScrollButton direction="right" onClick={() => handleScroll("right")} className="hidden md:flex" />

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory scroll-smooth"
        >
          {SORTED_GALLERY.map((img, index) => {
            const isImgLoading = !loadedImages[img.id];

            return (
              <div
                key={img.id}
                className="group relative h-[75vw] max-h-[380px] w-full md:h-[180px] md:w-[180px] shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] snap-center sm:snap-start transition-colors duration-150 hover:border-[var(--foreground)]"
              >
                {isImgLoading && <Skeleton className="absolute inset-0 z-10 h-full w-full rounded-none" />}
                <Image
                  src={`/images/gallery/${img.src}`}
                  alt={img.alt}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 640px) 100vw, 180px"
                  onLoad={() => setLoadedImages((prev) => ({ ...prev, [img.id]: true }))}
                  className={`object-cover grayscale-[20%] transition-all duration-300 ease-out group-hover:grayscale-0 group-hover:scale-[1.02] ${
                    isImgLoading ? "opacity-0" : "opacity-100"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-0 z-20 flex items-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-3 opacity-100 sm:opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${
                    isImgLoading ? "hidden" : "flex"
                  }`}
                >
                  <span className="font-mono text-[11px] text-neutral-200 line-clamp-2">
                    {img.alt}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
