"use client";

import { useQuery } from "convex/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCarousel } from "@/hooks/useCarousel";
import { api } from "../../convex/_generated/api";
import Button from "../ui/Button";
import Skeleton from "../ui/Skeleton";

const LINKEDIN_RECOMMENDATIONS_URL =
  "https://www.linkedin.com/in/christian-james-abendan-2218a640a/details/recommendations/";

const BREAKPOINTS = [
  { maxWidth: 640, limit: 3 },
  { maxWidth: 768, limit: 5 },
] as const;

const SKELETON_KEYS = ["s-0", "s-1", "s-2", "s-3", "s-4"] as const;

function useResponsiveLimit(defaultLimit = 10) {
  const [limit, setLimit] = useState(defaultLimit);

  useEffect(() => {
    const update = () => {
      const match = BREAKPOINTS.find((bp) => window.innerWidth < bp.maxWidth);
      setLimit(match ? match.limit : defaultLimit);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [defaultLimit]);

  return limit;
}

export default function Recommendations() {
  const recentReviews = useQuery(api.reviews.getRecentReviews);
  const maxItems = useResponsiveLimit(10);

  const reviews = recentReviews?.slice(0, maxItems) ?? [];
  const { activeIndex, selectedItem, visibleChunk, isFading, goToIndex } = useCarousel({
    items: reviews,
  });

  const isLoading = !recentReviews || !selectedItem;
  const skeletonCount = Math.min(maxItems > 5 ? 3 : maxItems, SKELETON_KEYS.length);

  return (
    <section className="py-12 sm:py-14 " id="recommendations">
      <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-8">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-[var(--muted-subtle)]">06</span>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--foreground)]">Recommendations</h2>
        </div>

        <a href={LINKEDIN_RECOMMENDATIONS_URL} target="_blank" rel="noopener noreferrer">
          <Button variant="secondary" className="h-8 px-3.5 text-xs">
            <span className="hidden sm:inline">Leave a Recommendation</span>
            <span className="inline sm:hidden">Recommend</span>
          </Button>
        </a>
      </div>

      {isLoading ? (
        <div className="flex min-h-[210px] flex-col justify-between gap-6 py-1">
          <div className="space-y-2.5 border-l border-[var(--border)] pl-5 sm:pl-7">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-[88%]" />
            <Skeleton className="h-6 w-[48%]" />
          </div>

          <div className="flex items-center gap-4 pl-5 sm:pl-7">
            <div className="flex -space-x-2">
              {SKELETON_KEYS.slice(0, skeletonCount).map((key) => (
                <Skeleton key={key} variant="circle" className="h-9 w-9" />
              ))}
            </div>
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        </div>
      ) : (
        <div className="flex min-h-[210px] flex-col justify-between gap-7 py-1">
          <blockquote
            className={`border-l border-[var(--border-strong)] pl-5 sm:pl-7 transition-all duration-200 ease-out will-change-transform ${
              isFading ? "opacity-0 -translate-y-1 scale-[0.99]" : "opacity-100 translate-y-0 scale-100"
            }`}
          >
            <p className="font-serif italic text-lg sm:text-xl leading-[1.7] text-[var(--foreground)]">
              &ldquo;{selectedItem.content}&rdquo;
            </p>
          </blockquote>

          <div className="flex flex-wrap items-center gap-4 pl-5 sm:pl-7">
            <div className="flex -space-x-2">
              {visibleChunk.map((review, index) => {
                const reviewIndex = reviews.findIndex((item) => item.id === review.id);
                const isActive = activeIndex === reviewIndex;

                return (
                  <button
                    key={review.id}
                    type="button"
                    onClick={() => goToIndex(reviewIndex)}
                    aria-label={`View recommendation from ${review.name}`}
                    aria-pressed={isActive}
                    className={`relative cursor-pointer rounded-full border transition-all duration-200 ${
                      isActive
                        ? "z-10 scale-110 border-[var(--foreground)] grayscale-0"
                        : "border-[var(--border)] grayscale opacity-55 hover:scale-105 hover:opacity-95"
                    }`}
                  >
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      width={36}
                      height={36}
                      priority={index < 2}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-1 min-w-0">
              <p className="truncate text-sm font-semibold text-[var(--foreground)]">{selectedItem.name}</p>
              <p className="truncate font-mono text-xs text-[var(--muted-subtle)]">{selectedItem.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
