import Image from "next/image";
import { ArrowRight, Camera, LayoutDashboard } from "lucide-react";
import { Reveal } from "../Reveal";

export function ThenNow() {
  return (
    <section aria-labelledby="then-now" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 grid-bg-light [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-primary-strong"><span className="h-px w-8 bg-primary/60" aria-hidden />Then → Now</p>
            <h2 id="then-now" className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Experience in the making.{" "}
              <span className="text-gradient-dark">Intelligence in the next chapter.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Years spent shaping product photography, catalogues, food, apparel and campaigns revealed the systems behind strong creative work. <strong className="font-semibold text-foreground">Fewdot 2.0</strong> turns that perspective into focused software.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid items-center gap-6 lg:grid-cols-[1fr_auto_1.15fr]">
          <Reveal className="group relative aspect-[4/3] overflow-hidden rounded-[28px] bg-ink">
            <Image
              src="/images/studio-1.jpg"
              alt="Fewdot-style photo studio with softbox lighting and a seamless white backdrop"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" aria-hidden />
            <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur">
              <Camera aria-hidden className="size-3.5" /> Then · Production house
            </div>
            <div className="absolute inset-x-5 bottom-5 text-white">
              <p className="text-xl font-semibold">1 lakh+ projects shot, styled and delivered</p>
              <p className="mt-1 text-sm text-white/75">Apparel · Food · Catalogue · Campaign</p>
            </div>
          </Reveal>

          <div className="flex justify-center" aria-hidden>
            <span className="flex size-14 items-center justify-center rounded-full border border-border bg-white text-primary-strong shadow-lg lg:rotate-0 rotate-90">
              <ArrowRight className="size-5" />
            </span>
          </div>

          <Reveal delay={0.15} className="relative">
            <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-indigo-200/60 to-emerald-100/60 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-[28px] border border-border bg-white shadow-[0_40px_80px_-40px_rgb(30_27_75/0.35)]">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <div className="flex items-center gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-rose-300" />
                  <span className="size-2.5 rounded-full bg-amber-300" />
                  <span className="size-2.5 rounded-full bg-emerald-300" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  <LayoutDashboard aria-hidden className="size-3.5" /> Now · Conceptual interface
                </span>
              </div>
              <div className="grid grid-cols-[56px_1fr]">
                <div className="flex flex-col items-center gap-3 border-r border-border bg-indigo-50/60 py-5" aria-hidden>
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className={`size-8 rounded-lg ${i === 0 ? "bg-primary-strong" : "bg-white ring-1 ring-border"}`} />
                  ))}
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Workspace</p>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">Active</span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {[
                      ["In progress", "24", "bg-indigo-500"],
                      ["In review", "08", "bg-amber-500"],
                      ["Ready", "16", "bg-emerald-500"],
                    ].map(([l, v, c]) => (
                      <div key={l} className="rounded-xl border border-border p-3">
                        <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground"><span className={`size-1.5 rounded-full ${c}`} aria-hidden />{l}</p>
                        <p className="mt-1 text-2xl font-bold tabular-nums">{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex h-28 items-end gap-2 rounded-xl border border-border p-3" aria-hidden>
                    {[40, 65, 50, 85, 60, 95, 70, 55, 80].map((h, i) => (
                      <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500 to-indigo-300" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                  <ul className="mt-4 space-y-2" aria-hidden>
                    {["Catalogue · SS27 drop", "Campaign · Festive food", "Marketplace · 120 SKUs"].map((t, i) => (
                      <li key={t} className="flex items-center justify-between rounded-lg bg-indigo-50/60 px-3 py-2 text-xs">
                        <span className="font-medium">{t}</span>
                        <span className="text-muted-foreground">{["Review", "Draft", "Approved"][i]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
