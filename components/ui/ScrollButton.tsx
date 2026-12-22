import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

interface ScrollButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  direction: "left" | "right";
}

export default function ScrollButton({
  direction,
  className = "",
  ...props
}: ScrollButtonProps) {
  const isLeft = direction === "left";
  const positionClass = isLeft ? "left-2" : "right-2";
  const ariaLabel = isLeft ? "Scroll Left" : "Scroll Right";

  return (
    <button
      type="button"
      className={`absolute top-0 bottom-0 my-auto z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)]/90 text-[var(--foreground)] backdrop-blur-sm transition-all duration-150 hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] cursor-pointer ${positionClass} ${className}`}
      aria-label={ariaLabel}
      {...props}
    >
      {isLeft ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
    </button>
  );
}
