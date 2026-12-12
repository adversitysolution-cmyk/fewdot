"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/data";
import { ClientMarquee } from "../ClientMarquee";
import { Reveal } from "../Reveal";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  // Render the real number on the server (SEO / no-JS), then count up on view.
  const [val, setVal] = useState(to);
  const started = useRef(false);
  useEffect(() => {
    if (!reduce && !started.current) setVal(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!inView) return;
    started.current = true;
    if (reduce) return setVal(to);
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

export function Proof() {
  return (
    <section aria-labelledby="proof-title" className="relative bg-white py-20 md:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-primary-strong">Proof before promises</p>
          <h2 id="proof-title" className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            A decade of trusted production for brands you know.
          </h2>
        </Reveal>
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white px-6 py-8 text-center">
              <dd className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-2 text-sm text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-12">
        <ClientMarquee />
      </div>
    </section>
  );
}
