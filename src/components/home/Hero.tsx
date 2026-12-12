"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import clsx from "clsx";
import { products } from "@/lib/data";
import { ProductIcon } from "../ProductIcon";
import { LogoMark } from "../Logo";

const ease = [0.16, 1, 0.3, 1] as const;

// Positions (in %) for the six product nodes around the core.
const nodes = [
  { x: 50, y: 8 },
  { x: 88, y: 30 },
  { x: 88, y: 72 },
  { x: 50, y: 92 },
  { x: 12, y: 72 },
  { x: 12, y: 30 },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (d: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease, delay: d } };

  return (
    <section className="relative isolate overflow-hidden bg-ink pt-[72px] text-white">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 grid-bg [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" aria-hidden />
      <div className="absolute -left-40 top-20 -z-10 size-[520px] rounded-full bg-primary/30 blur-[120px]" aria-hidden />
      <div className="absolute -right-20 bottom-0 -z-10 size-[420px] rounded-full bg-emerald-500/15 blur-[120px]" aria-hidden />

      <div className="container-x grid items-center gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-8 lg:py-28">
        <div className="lg:col-span-6">
          <motion.p {...fade(0)} className="eyebrow inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-indigo-200">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden />
            Fewdot. Reimagined.
          </motion.p>
          <motion.h1 {...fade(0.08)} className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            From creating for brands to building <span className="text-gradient">the tools behind them.</span>
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed text-indigo-100/75">
            A decade-old Bengaluru creative production house — 1 lakh+ projects for 100+ brands — is becoming a connected family of thoughtful AI and business products.
          </motion.p>
          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary-strong px-6 text-[15px] font-semibold text-white shadow-[0_12px_40px_-10px_rgb(99_102_241/0.9)] transition-colors hover:bg-indigo-500"
            >
              Explore the ecosystem
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/company#journey"
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-[15px] font-semibold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/10"
            >
              <PlayCircle aria-hidden className="size-5 text-indigo-300" />
              See our journey
            </Link>
          </motion.div>
        </div>

        {/* Ecosystem visual */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-[560px] lg:col-span-6"
          role="img"
          aria-label="Diagram: six Fewdot products connected to one shared core"
        >
          <div className="absolute inset-[14%] rounded-full border border-dashed border-white/15 animate-orbit" aria-hidden />
          <div className="absolute inset-[28%] rounded-full border border-white/10" aria-hidden />
          <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" aria-hidden>
            <defs>
              <linearGradient id="ln" x1="0" x2="1">
                <stop offset="0" stopColor="#818CF8" stopOpacity=".1" />
                <stop offset="1" stopColor="#818CF8" stopOpacity=".7" />
              </linearGradient>
            </defs>
            {nodes.map((n, i) => (
              <motion.line
                key={i}
                x1="50"
                y1="50"
                x2={n.x}
                y2={n.y}
                stroke="url(#ln)"
                strokeWidth=".3"
                strokeDasharray="1 1.2"
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.5 + i * 0.08 }}
              />
            ))}
          </svg>

          {/* Core */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 -m-6 rounded-full bg-primary/40 blur-2xl animate-pulse-soft" aria-hidden />
            <div className="relative flex size-32 flex-col items-center justify-center rounded-[2rem] border border-white/15 bg-gradient-to-br from-indigo-500/30 to-ink-2 shadow-2xl backdrop-blur sm:size-36">
              <LogoMark className="size-10 text-white" />
              <p className="mt-2 text-sm font-bold">fewdot.</p>
              <p className="font-mono text-[9px] uppercase tracking-widest text-indigo-200/70">one ecosystem</p>
            </div>
          </div>

          {products.map((p, i) => (
            <motion.div
              key={p.slug}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${nodes[i].x}%`, top: `${nodes[i].y}%` }}
              initial={reduce ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease, delay: 0.7 + i * 0.08 }}
            >
              <Link
                href={`/products/${p.slug}`}
                className={clsx(
                  "group flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.06] p-2 pr-3.5 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-indigo-300/40 hover:bg-white/10",
                  "motion-safe:animate-[float_6s_ease-in-out_infinite]",
                )}
                style={{ animationDelay: `${i * 0.7}s` }}
              >
                <span className={clsx("flex size-9 items-center justify-center rounded-xl bg-gradient-to-br text-white", p.hue)}>
                  <ProductIcon icon={p.icon} className="size-4" />
                </span>
                <span className="hidden sm:block">
                  <span className="block whitespace-nowrap text-[13px] font-semibold leading-tight">{p.name}</span>
                  <span className="block whitespace-nowrap text-[10.5px] text-indigo-200/70">{p.status}</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Fact strip */}
      <div className="border-t border-white/10 bg-white/[0.02]">
        <dl className="container-x grid grid-cols-2 gap-x-6 divide-white/10 md:grid-cols-4 md:gap-x-0 md:divide-x">
          {[
            ["2013–present", "Fewdot creative leadership"],
            ["Bengaluru", "Built from a creative ecosystem"],
            ["6 products", "Planned connected portfolio"],
            ["Human review", "Central to responsible AI"],
          ].map(([k, v], i) => (
            <div key={k} className={clsx("py-6 md:px-6", i === 0 && "md:pl-0")}>
              <dt className="text-lg font-semibold text-white">{k}</dt>
              <dd className="mt-1 text-sm text-indigo-100/60">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
