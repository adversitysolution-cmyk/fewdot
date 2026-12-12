import Image from "next/image";
import clsx from "clsx";
import type { Product } from "@/lib/data";
import { ProductIcon } from "./ProductIcon";

// Conceptual, non-final UI previews — clearly labelled as such.
export function ProductMock({ product: p }: { product: Product }) {
  return (
    <div className="relative">
      <div className={clsx("absolute -inset-6 rounded-[40px] bg-gradient-to-br opacity-30 blur-3xl", p.hue)} aria-hidden />
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white text-foreground shadow-2xl" role="img" aria-label={`Conceptual interface preview of ${p.name}`}>
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-2">
            <span className={clsx("flex size-6 items-center justify-center rounded-md bg-gradient-to-br text-white", p.hue)}>
              <ProductIcon icon={p.icon} className="size-3.5" />
            </span>
            <span className="text-sm font-semibold">{p.name}</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Concept · not final</span>
        </div>
        <div className="p-5">{body(p)}</div>
      </div>
    </div>
  );
}

function Row({ a, b, c, tone = "bg-indigo-500" }: { a: string; b: string; c: string; tone?: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5 text-sm">
      <span className="flex items-center gap-2.5">
        <span className={clsx("size-2 rounded-full", tone)} />
        <span className="font-medium">{a}</span>
      </span>
      <span className="text-muted-foreground">{b}</span>
      <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">{c}</span>
    </div>
  );
}

function body(p: Product) {
  switch (p.slug) {
    case "dotmails":
      return (
        <div className="grid grid-cols-[110px_1fr] gap-4">
          <ul className="space-y-1 text-sm">
            {["Inbox · 12", "Assigned to me", "Clients", "Vendors", "Done"].map((t, i) => (
              <li key={t} className={clsx("rounded-lg px-2.5 py-1.5", i === 0 ? "bg-indigo-50 font-semibold text-primary-strong" : "text-muted-foreground")}>{t}</li>
            ))}
          </ul>
          <div className="space-y-2">
            <Row a="SS27 catalogue brief" b="Priya" c="Owner: You" />
            <Row a="Quote · 120 SKUs" b="Arjun" c="Awaiting" tone="bg-amber-500" />
            <Row a="Final delivery links" b="Studio" c="Sent" tone="bg-emerald-500" />
            <Row a="Model call sheet" b="Neha" c="Handoff" tone="bg-pink-500" />
          </div>
        </div>
      );
    case "dotmask":
      return (
        <div className="space-y-2">
          {[
            ["Marketplace seller login", "Commerce vault", "3 people"],
            ["Brand social accounts", "Client · Apparel", "2 people"],
            ["Studio Wi-Fi", "Office vault", "Team"],
            ["Cloud storage admin", "IT vault", "1 person"],
          ].map(([a, b, c], i) => (
            <Row key={a} a={a} b={b} c={c} tone={["bg-emerald-500", "bg-indigo-500", "bg-sky-500", "bg-amber-500"][i]} />
          ))}
          <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2.5 text-sm text-emerald-900 ring-1 ring-emerald-200">
            <span className="font-medium">Access review due</span>
            <span>4 vaults · Friday</span>
          </div>
        </div>
      );
    case "dot-crm":
      return (
        <div className="grid grid-cols-3 gap-3">
          {[
            ["Lead", ["Apparel D2C", "Food brand"]],
            ["Proposal", ["Marketplace", "Lifestyle"]],
            ["Won", ["Footwear"]],
          ].map(([col, items]) => (
            <div key={col as string} className="rounded-xl bg-muted/70 p-2.5">
              <p className="px-1 text-xs font-semibold text-muted-foreground">{col as string}</p>
              <div className="mt-2 space-y-2">
                {(items as string[]).map((t) => (
                  <div key={t} className="rounded-lg border border-border bg-white p-2.5 text-xs shadow-sm">
                    <p className="font-semibold">{t}</p>
                    <p className="mt-1 text-muted-foreground">Next: follow-up</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    case "dot-hrm":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            {[["On leave", "3"], ["Onboarding", "2"], ["Approvals", "5"]].map(([a, b]) => (
              <div key={a} className="rounded-xl border border-border p-3">
                <p className="text-xs text-muted-foreground">{a}</p>
                <p className="mt-1 text-2xl font-bold">{b}</p>
              </div>
            ))}
          </div>
          <Row a="Leave · 2 days" b="Studio team" c="Approve" tone="bg-pink-500" />
          <Row a="Onboarding checklist" b="New stylist" c="4 / 6" tone="bg-indigo-500" />
          <Row a="Expense · props" b="Production" c="Review" tone="bg-amber-500" />
        </div>
      );
    case "ai-commerce-studio":
      return (
        <div className="grid grid-cols-[1.2fr_1fr] gap-3">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-stone-100">
            <Image src="/images/ecom-1.jpg" alt="" fill sizes="300px" className="object-cover" />
            <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold">Original</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {["from-indigo-300 to-violet-400", "from-amber-100 to-rose-300", "from-emerald-200 to-sky-400", "from-stone-100 to-stone-300"].map((g) => (
              <div key={g} className={clsx("relative aspect-square overflow-hidden rounded-lg bg-gradient-to-br", g)}>
                <Image src="/images/ecom-1.jpg" alt="" fill sizes="120px" className="object-cover mix-blend-multiply" />
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return (
        <div className="space-y-3">
          <div className="rounded-xl bg-gradient-to-br from-violet-50 to-indigo-50 p-4 ring-1 ring-indigo-100">
            <p className="text-xs font-semibold text-primary-strong">Brand diagnostic</p>
            <p className="mt-1 text-sm">Positioning clarity</p>
            <div className="mt-2 h-2 rounded-full bg-white"><div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" /></div>
          </div>
          <Row a="Launch playbook" b="Week 2 of 6" c="Active" />
          <Row a="Catalogue plan" b="Consultant" c="Reviewed" tone="bg-emerald-500" />
          <Row a="Sales narrative" b="Draft" c="Pending" tone="bg-amber-500" />
        </div>
      );
  }
}
