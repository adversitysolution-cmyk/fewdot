import clsx from "clsx";
import type { ProductStatus } from "@/lib/data";

const tone: Record<ProductStatus, string> = {
  Preview: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  "In development": "bg-indigo-50 text-indigo-800 ring-indigo-200",
  "Concept preview": "bg-amber-50 text-amber-800 ring-amber-200",
  "Scope review": "bg-slate-100 text-slate-700 ring-slate-200",
};
const dot: Record<ProductStatus, string> = {
  Preview: "bg-emerald-500",
  "In development": "bg-indigo-500",
  "Concept preview": "bg-amber-500",
  "Scope review": "bg-slate-400",
};

export function StatusBadge({ status, dark, className }: { status: ProductStatus; dark?: boolean; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset",
        dark ? "bg-white/10 text-white ring-white/20" : tone[status],
        className,
      )}
    >
      <span className={clsx("size-1.5 rounded-full", dot[status])} aria-hidden />
      {status}
    </span>
  );
}
