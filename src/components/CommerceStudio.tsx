"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, MoveHorizontal } from "lucide-react";
import clsx from "clsx";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

// The product photo has a light, near-white background. Multiplying it over a
// styled backdrop changes the scene while leaving the product untouched —
// a visual stand-in for "new direction, same product".
const directions = [
  { key: "Minimal", bg: "bg-gradient-to-br from-stone-100 via-stone-200 to-stone-300", note: "Soft neutrals, clean shadows, marketplace-safe." },
  { key: "Editorial", bg: "bg-gradient-to-br from-indigo-300 via-violet-400 to-fuchsia-400", note: "Bold colour fields for campaign headers." },
  { key: "Lifestyle", bg: "bg-gradient-to-br from-amber-100 via-orange-200 to-rose-300", note: "Warm daylight tones for social and lookbooks." },
  { key: "Seasonal", bg: "bg-gradient-to-br from-emerald-200 via-teal-300 to-sky-400", note: "Fresh palettes for drops and festive moments." },
] as const;

export function CommerceStudio({ compact = false }: { compact?: boolean }) {
  const [dir, setDir] = useState(1);
  const [pos, setPos] = useState(50);
  const d = directions[dir];

  return (
    <section aria-labelledby="studio-title" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
      <div className="absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" aria-hidden />
      <div className="absolute right-0 top-1/3 size-[480px] rounded-full bg-fuchsia-500/15 blur-[120px]" aria-hidden />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-indigo-300"><span className="h-px w-8 bg-indigo-400/60" aria-hidden />AI Commerce Studio</p>
          <h2 id="studio-title" className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            One product image. <span className="text-gradient">A world of creative directions.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-indigo-100/75">
            Turn clean product imagery into reviewed, campaign-ready variations — without ever losing the product itself.
          </p>
          <ul className="mt-8 space-y-3">
            {["Controlled style directions", "Original-to-output review", "Version history and exports"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[15px]">
                <span className="flex size-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
                  <Check aria-hidden className="size-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          {!compact && (
            <div className="mt-10">
              <Button href="/products/ai-commerce-studio">Open workspace preview</Button>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-3 shadow-2xl backdrop-blur sm:p-4">
            <div className="flex items-center justify-between px-2 pb-3 font-mono text-[10px] uppercase tracking-widest text-indigo-200/70">
              <span>Original</span>
              <span>Direction · {d.key}</span>
            </div>
            <div className="relative aspect-[4/3] select-none overflow-hidden rounded-2xl bg-stone-100">
              {/* Output layer */}
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={d.key}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className={clsx("absolute inset-0", d.bg)}
                >
                  <Image src="/images/ecom-1.jpg" alt={`Product shown in the ${d.key} direction`} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover mix-blend-multiply" />
                </motion.div>
              </AnimatePresence>
              {/* Original layer, clipped */}
              <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                <Image src="/images/ecom-1.jpg" alt="Original product photo on a plain background" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" priority={false} />
              </div>
              {/* Handle */}
              <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.1)]" style={{ left: `${pos}%` }} aria-hidden>
                <span className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-foreground shadow-lg">
                  <MoveHorizontal className="size-4" />
                </span>
              </div>
              <label htmlFor="compare" className="sr-only">Compare original and output</label>
              <input
                id="compare"
                type="range"
                min={0}
                max={100}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                className="absolute inset-0 size-full cursor-ew-resize opacity-0"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">Original</span>
              <span className="absolute bottom-3 right-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-foreground backdrop-blur">Concept output</span>
            </div>
            <div className="mt-4 flex flex-col gap-3 px-1 xl:flex-row xl:items-center xl:justify-between">
              <div role="tablist" aria-label="Style direction" className="flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white/5 p-1 [scrollbar-width:none]">
                {directions.map((x, i) => (
                  <button
                    key={x.key}
                    role="tab"
                    aria-selected={i === dir}
                    onClick={() => setDir(i)}
                    className={clsx(
                      "relative min-h-10 shrink-0 rounded-full px-4 text-sm font-medium transition-colors",
                      i === dir ? "text-foreground" : "text-indigo-100/70 hover:text-white",
                    )}
                  >
                    {i === dir && <motion.span layoutId="dir-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <span className="relative">{x.key}</span>
                  </button>
                ))}
              </div>
              <p className="text-sm text-indigo-100/60" aria-live="polite">{d.note}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
