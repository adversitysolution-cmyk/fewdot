"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { solutions, productBySlug } from "@/lib/data";
import { ProductIcon } from "./ProductIcon";
import { SectionHeading } from "./SectionHeading";

export function SolutionsTabs() {
  const [active, setActive] = useState(0);
  const s = solutions[active];
  return (
    <section aria-labelledby="solutions-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Built around real work"
          title={<span id="solutions-title">Shaped by the teams we&apos;ve worked beside.</span>}
          body="Ten years inside brand, sales and studio operations showed us where work gets stuck. Each solution starts there."
        />
        <div role="tablist" aria-label="Solutions" className="mt-12 flex gap-1 overflow-x-auto border-b border-border [scrollbar-width:none]">
          {solutions.map((x, i) => (
            <button
              key={x.slug}
              role="tab"
              id={`tab-${x.slug}`}
              aria-selected={i === active}
              aria-controls={`panel-${x.slug}`}
              onClick={() => setActive(i)}
              className={clsx(
                "relative min-h-12 shrink-0 px-5 text-[15px] font-semibold transition-colors",
                i === active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {x.label}
              {i === active && <motion.span layoutId="sol-underline" className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary-strong" />}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={s.slug}
            id={`panel-${s.slug}`}
            role="tabpanel"
            aria-labelledby={`tab-${s.slug}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid overflow-hidden rounded-[28px] border border-border bg-white lg:grid-cols-2"
          >
            <div className="flex flex-col p-8 sm:p-12">
              <p className="font-mono text-sm text-primary-strong">0{active + 1} / 0{solutions.length}</p>
              <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{s.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{s.body}</p>
              <ul className="mt-6 space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <Check aria-hidden className="size-4 text-accent" /> {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                {s.products.map((slug) => {
                  const p = productBySlug(slug)!;
                  return (
                    <Link key={slug} href={`/products/${slug}`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-background px-3 pr-4 text-sm font-medium transition-colors hover:border-indigo-200 hover:bg-indigo-50">
                      <span className={clsx("flex size-6 items-center justify-center rounded-full bg-gradient-to-br text-white", p.hue)}>
                        <ProductIcon icon={p.icon} className="size-3" />
                      </span>
                      {p.name}
                    </Link>
                  );
                })}
              </div>
              <Link href={`/solutions#${s.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-10 text-sm font-semibold text-primary-strong hover:gap-2.5 transition-all">
                Explore this solution <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <div className="relative min-h-[320px] bg-muted">
              <Image src={s.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-ink/40 to-transparent" aria-hidden />
              <div className="absolute bottom-6 left-6 rounded-2xl border border-white/20 bg-white/85 p-4 shadow-xl backdrop-blur">
                <p className="eyebrow text-muted-foreground">Shared identity</p>
                <p className="mt-1 text-sm font-semibold">Independent product data</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
