import Link from "next/link";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";
import type { ReactNode } from "react";

type Variant = "primary" | "accent" | "ghost" | "light" | "outline-dark";

const styles: Record<Variant, string> = {
  primary:
    "bg-primary-strong text-white shadow-[0_10px_30px_-10px_rgb(79_70_229/0.7)] hover:bg-indigo-700",
  accent:
    "bg-accent-strong text-white shadow-[0_10px_30px_-10px_rgb(4_120_87/0.7)] hover:bg-emerald-800",
  ghost: "text-foreground ring-1 ring-inset ring-border bg-white/70 hover:bg-white hover:ring-indigo-200",
  light: "bg-white text-foreground hover:bg-indigo-50",
  "outline-dark": "text-white ring-1 ring-inset ring-white/25 hover:bg-white/10",
};

export function Button({
  href,
  children,
  variant = "primary",
  arrow = true,
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  external?: boolean;
}) {
  const cls = clsx(
    "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98]",
    styles[variant],
    className,
  );
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
