"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X, ArrowUpRight, Camera } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./Logo";
import { nav, products } from "@/lib/data";
import { ProductIcon } from "./ProductIcon";
import { StatusBadge } from "./StatusBadge";

type MenuKey = "products" | "solutions" | "company" | "resources";
const menus: { key: MenuKey; label: string }[] = [
  { key: "products", label: "Products" },
  { key: "solutions", label: "Solutions" },
  { key: "company", label: "Company" },
  { key: "resources", label: "Resources" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const solid = scrolled || open !== null;

  const enter = (k: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(k);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
        solid
          ? "border-b border-border bg-white/85 shadow-[0_8px_30px_-12px_rgb(30_27_75/0.15)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground"
      >
        Skip to content
      </a>
      <nav className="container-x flex h-[72px] items-center justify-between gap-6" aria-label="Main">
        <Logo dark={!solid} />

        <ul className="hidden items-center gap-1 lg:flex" onMouseLeave={leave}>
          {menus.map((m) => (
            <li key={m.key} onMouseEnter={() => enter(m.key)}>
              <button
                type="button"
                aria-expanded={open === m.key}
                aria-controls={`menu-${m.key}`}
                onClick={() => setOpen(open === m.key ? null : m.key)}
                className={clsx(
                  "inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 text-sm font-medium transition-colors",
                  solid ? "text-foreground/80 hover:bg-indigo-50 hover:text-foreground" : "text-white/80 hover:bg-white/10 hover:text-white",
                  open === m.key && (solid ? "bg-indigo-50 text-foreground" : "bg-white/10 text-white"),
                )}
              >
                {m.label}
                <ChevronDown
                  aria-hidden
                  className={clsx("size-4 transition-transform duration-200", open === m.key && "rotate-180")}
                />
              </button>
            </li>
          ))}
          <li onMouseEnter={leave}>
            <NavLink href="/creative-legacy" solid={solid} active={pathname === "/creative-legacy"}>
              Creative Legacy
            </NavLink>
          </li>
          <li onMouseEnter={leave}>
            <NavLink href="/products/ai-commerce-studio" solid={solid} active={pathname === "/products/ai-commerce-studio"}>
              AI Studio
            </NavLink>
          </li>
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/contact"
            className={clsx(
              "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors",
              solid ? "text-foreground hover:bg-indigo-50" : "text-white hover:bg-white/10",
            )}
          >
            Talk to us
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary-strong px-5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgb(79_70_229/0.8)] transition-colors hover:bg-indigo-700"
          >
            Explore products
            <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>

        <button
          type="button"
          className={clsx(
            "inline-flex size-11 items-center justify-center rounded-full lg:hidden",
            solid ? "text-foreground hover:bg-indigo-50" : "text-white hover:bg-white/10",
          )}
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-expanded={mobile}
          onClick={() => setMobile((v) => !v)}
        >
          {mobile ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key={open}
            id={`menu-${open}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => enter(open)}
            onMouseLeave={leave}
            className="absolute inset-x-0 top-full hidden border-b border-border bg-white/95 backdrop-blur-xl lg:block"
          >
            <div className="container-x py-8">
              {open === "products" ? <ProductsMenu /> : <SimpleMenu items={nav[open]} label={open} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-white lg:hidden"
          >
            <div className="container-x flex flex-col gap-2 py-6">
              {menus.map((m) => (
                <details key={m.key} className="group rounded-2xl border border-border open:bg-indigo-50/50">
                  <summary className="flex min-h-12 items-center justify-between px-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                    {m.label}
                    <ChevronDown aria-hidden className="size-5 transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="px-2 pb-3">
                    {nav[m.key].map((i) => (
                      <li key={i.href + i.label}>
                        <Link href={i.href} className="block rounded-xl px-3 py-2.5 text-[15px] text-muted-foreground hover:bg-white hover:text-foreground">
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
              <Link href="/creative-legacy" className="flex min-h-12 items-center rounded-2xl border border-border px-4 font-semibold">
                Creative Legacy
              </Link>
              <Link href="/products/ai-commerce-studio" className="flex min-h-12 items-center rounded-2xl border border-border px-4 font-semibold">
                AI Studio
              </Link>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link href="/contact" className="flex min-h-12 items-center justify-center rounded-full font-semibold ring-1 ring-border">
                  Talk to us
                </Link>
                <Link href="/products" className="flex min-h-12 items-center justify-center rounded-full bg-primary-strong font-semibold text-white">
                  Explore products
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ href, children, solid, active }: { href: string; children: React.ReactNode; solid: boolean; active?: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={clsx(
        "inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition-colors",
        solid ? "text-foreground/80 hover:bg-indigo-50 hover:text-foreground" : "text-white/80 hover:bg-white/10 hover:text-white",
        active && (solid ? "text-foreground" : "text-white"),
      )}
    >
      {children}
    </Link>
  );
}

function ProductsMenu() {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-8 grid grid-cols-2 gap-2">
        {products.map((p) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            className="group flex gap-4 rounded-2xl p-3 transition-colors hover:bg-indigo-50"
          >
            <span className={clsx("flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white", p.hue)}>
              <ProductIcon icon={p.icon} className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className="font-semibold text-foreground">{p.name}</span>
                <StatusBadge status={p.status} className="!py-0.5 !text-[10px]" />
              </span>
              <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{p.short}</span>
            </span>
          </Link>
        ))}
      </div>
      <Link
        href="/creative-legacy"
        className="group relative col-span-4 overflow-hidden rounded-3xl bg-ink p-6 text-white"
      >
        <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
        <div className="absolute -right-10 -top-10 size-48 rounded-full bg-primary/40 blur-3xl" aria-hidden />
        <div className="relative flex h-full flex-col justify-between gap-10">
          <Camera aria-hidden className="size-6 text-indigo-300" />
          <div>
            <p className="eyebrow text-indigo-300">Since 2013</p>
            <p className="mt-2 text-xl font-semibold leading-snug">The production house behind 1 lakh+ projects.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-200 group-hover:text-white">
              Visit Creative Legacy <ArrowUpRight aria-hidden className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

function SimpleMenu({ items, label }: { items: { label: string; href: string; desc: string }[]; label: string }) {
  return (
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-3">
        <p className="eyebrow text-primary-strong">{label}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {label === "solutions"
            ? "Products shaped around the real work of commerce, creative, sales, people and security teams."
            : label === "company"
              ? "From a Bengaluru production house to a connected product family."
              : "Ideas, guides and updates from the Fewdot team."}
        </p>
      </div>
      <div className="col-span-9 grid grid-cols-3 gap-2">
        {items.map((i) => (
          <Link key={i.href + i.label} href={i.href} className="group rounded-2xl p-4 transition-colors hover:bg-indigo-50">
            <span className="flex items-center gap-1 font-semibold text-foreground">
              {i.label}
              <ArrowUpRight aria-hidden className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
            </span>
            <span className="mt-1 block text-sm leading-snug text-muted-foreground">{i.desc}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
