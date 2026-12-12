"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { legacy } from "@/lib/data";

const filters = ["All", "Apparel", "Food", "E-commerce", "Digital"] as const;

export function PortfolioGrid() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const items = legacy.filter((w) => f === "All" || w.category === f);
  return (
    <div>
      <div role="group" aria-label="Filter portfolio" className="flex flex-wrap gap-2">
        {filters.map((x) => (
          <button
            key={x}
            type="button"
            aria-pressed={f === x}
            onClick={() => setF(x)}
            className={clsx(
              "min-h-11 rounded-full px-5 text-sm font-semibold transition-colors",
              f === x ? "bg-foreground text-white" : "border border-border bg-white text-foreground hover:border-indigo-200 hover:bg-indigo-50",
            )}
          >
            {x}
          </button>
        ))}
      </div>
      <motion.ul layout className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
        <AnimatePresence mode="popLayout">
          {items.map((w) => (
            <motion.li
              layout
              key={w.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[3/4] overflow-hidden rounded-[22px] bg-ink"
            >
              <Image src={w.image} alt={`${w.title} — ${w.tag}`} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" aria-hidden />
              <div className="absolute inset-x-4 bottom-4 text-white">
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/70">{w.tag}</p>
                <p className="mt-1 text-lg font-semibold">{w.title}</p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
