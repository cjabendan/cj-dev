import type { HTMLAttributes } from "react";

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "rectangle" | "circle";
}

export default function Skeleton({
  variant = "rectangle",
  className = "",
  ...props
}: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-[var(--border)]/60 ${
        variant === "circle" ? "rounded-full" : "rounded-lg"
      } ${className}`}
      {...props}
    />
  );
}
