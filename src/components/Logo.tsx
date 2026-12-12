import Link from "next/link";
import clsx from "clsx";

export function LogoMark({ className }: { className?: string }) {
  // Four-dot mark echoing the original Fewdot identity.
  return (
    <svg viewBox="0 0 32 32" className={clsx("size-7", className)} aria-hidden>
      <circle cx="16" cy="6" r="4" fill="#6366F1" />
      <circle cx="6" cy="16" r="4" fill="#22D3EE" />
      <circle cx="26" cy="16" r="4" fill="#EC4899" />
      <circle cx="16" cy="26" r="4" fill="#10B981" />
      <circle cx="16" cy="16" r="2.5" fill="currentColor" opacity=".9" />
    </svg>
  );
}

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Fewdot home"
      className={clsx("inline-flex items-center gap-2 text-xl font-bold tracking-tight", dark ? "text-white" : "text-foreground", className)}
    >
      <LogoMark />
      <span>
        fewdot<span className="text-primary">.</span>
      </span>
    </Link>
  );
}
