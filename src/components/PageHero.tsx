import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, body, children }: { eyebrow: string; title: ReactNode; body?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-[72px] text-white">
      <div className="absolute inset-0 -z-10 grid-bg [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden />
      <div className="absolute -left-32 -top-10 -z-10 size-[420px] rounded-full bg-primary/30 blur-[120px]" aria-hidden />
      <div className="absolute -right-24 bottom-0 -z-10 size-[360px] rounded-full bg-emerald-500/10 blur-[120px]" aria-hidden />
      <div className="container-x py-20 md:py-28">
        <Reveal className="max-w-4xl">
          <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-indigo-200">{eyebrow}</p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
          {body && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-indigo-100/75">{body}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
