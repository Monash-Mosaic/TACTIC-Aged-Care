import Link from "next/link";

import { cn } from "@/lib/cn";

type ButtonVariant = "solid" | "outline" | "ghost" | "dark" | "light";
type ButtonSize = "default" | "lg";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  /** Replaces the arrow when set, e.g. a brand icon. */
  icon?: React.ReactNode;
  current?: boolean;
  className?: string;
  onClick?: () => void;
};

const variants: Record<ButtonVariant, string> = {
  solid: "border border-ink bg-ink text-white hover:bg-[#2a2a2a]",
  outline: "border border-current bg-transparent hover:bg-white/10",
  ghost: "border border-transparent bg-transparent hover:bg-white/10",
  // Design-file buttons: filled #141414 and outlined on a light surface.
  dark: "border border-hairline bg-button-hover-bg font-body text-button-text hover:bg-ink",
  light:
    "border border-button-border bg-button-bg font-body text-text-primary hover:bg-neutral-100",
};

const sizes: Record<ButtonSize, string> = {
  default: "h-10 px-4 text-sm font-medium",
  lg: "min-h-12 px-6 py-3 text-base font-normal tracking-[0.01em]",
};

export function Button({
  href,
  children,
  variant = "solid",
  size = "default",
  showArrow = false,
  icon,
  current = false,
  className,
  onClick,
}: ButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={current ? "page" : undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
        sizes[size],
        variants[variant],
        className
      )}
    >
      {children}
      {icon ?? (showArrow ? <ArrowIcon /> : null)}
    </Link>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M2.5 8h10.5M9.25 4.25 13 8l-3.75 3.75"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
