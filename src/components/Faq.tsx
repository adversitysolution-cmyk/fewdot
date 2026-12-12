"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import clsx from "clsx";
import { faqs } from "@/lib/data";
import { Reveal } from "./Reveal";
import { Button } from "./Button";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section aria-labelledby="faq-title" className="py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-primary-strong"><span className="h-px w-8 bg-primary/60" aria-hidden />Common questions</p>
          <h2 id="faq-title" className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">Clarity before commitment.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            Product availability, features and commercial terms stay clearly labelled until verified.
          </p>
          <div className="mt-8">
            <Button href="/contact" variant="ghost">Ask us anything</Button>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <ul className="divide-y divide-border rounded-[24px] border border-border bg-white">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex min-h-16 w-full items-center justify-between gap-6 px-6 py-5 text-left text-[17px] font-semibold transition-colors hover:text-primary-strong"
                    >
                      {f.q}
                      <span className={clsx("flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300", isOpen ? "rotate-45 border-primary-strong bg-primary-strong text-white" : "border-border")}>
                        <Plus aria-hidden className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-a-${i}`}
                        role="region"
                        aria-labelledby={`faq-q-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 leading-relaxed text-muted-foreground">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
