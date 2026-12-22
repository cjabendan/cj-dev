import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "default";
  icon?: ReactNode;
}

export default function Button({
  variant = "primary",
  icon,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex h-9 items-center justify-center rounded-full text-xs font-medium transition-all duration-150 cursor-pointer whitespace-nowrap select-none";

  const variantClasses = {
    primary:
      "px-4 gap-2 bg-[var(--foreground)] text-[var(--background)] border border-[var(--foreground)] hover:opacity-85",
    secondary:
      "px-4 gap-2 bg-transparent text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--foreground)] hover:bg-[var(--surface-hover)]",
    default:
      "px-3 gap-1.5 bg-transparent text-[var(--muted)] hover:text-[var(--foreground)]",
  }[variant];

  return (
    <button
      type={props.type ?? "button"}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {icon && variant !== "default" && <span className="shrink-0 flex items-center">{icon}</span>}
      <span className="truncate">{children}</span>
      {icon && variant === "default" && <span className="shrink-0 flex items-center">{icon}</span>}
    </button>
  );
}
