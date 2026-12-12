import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { Linkedin } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { Button } from "./Button";
import { contact, timeline } from "@/lib/data";

export function Founder({ full = false }: { full?: boolean }) {
  const steps = timeline.slice(0, 3);
  return (
    <section id="founder" aria-labelledby="founder-title" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          {/* Portrait placeholder: swap /images/studio-3.jpg for an approved founder portrait. */}
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[32px] bg-ink">
            <Image src="/images/studio-3.jpg" alt="" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/50 via-ink/40 to-ink" aria-hidden />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="flex size-36 items-center justify-center rounded-full border border-white/20 bg-white/10 text-5xl font-bold tracking-tight backdrop-blur-md">VP</span>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-indigo-200/80">Founder · Fewdot</p>
            </div>
            <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 p-4 text-white backdrop-blur-md">
              <div>
                <p className="text-sm font-semibold">15+ years</p>
                <p className="text-xs text-white/70">Visual communication & e-commerce imagery</p>
              </div>
              <BadgeCheck aria-hidden className="size-6 text-emerald-300" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3 text-primary-strong"><span className="h-px w-8 bg-primary/60" aria-hidden />Founder spotlight</p>
          <h2 id="founder-title" className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">Vinay PM</h2>
          <p className="mt-3 text-lg font-medium text-foreground/80">Founder & CEO, Fewdot Creative Solutions Pvt Ltd</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Vinay is a Bengaluru-based entrepreneur, creative strategist and business consultant with 15+ years of experience across visual communication, production, business development and e-commerce imagery.
          </p>
          {full && (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Under Vinay's leadership, Fewdot has grown into a 35+ person studio that has served 100+ brands, completed 1 lakh+ projects and helped launch 20+ brands from the ground up — and is now channelling that experience into Fewdot 2.0.
            </p>
          )}
          <ol className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {steps.map((t, i) => (
              <li key={t.year} className="relative rounded-2xl border border-border bg-white p-4">
                <span className="font-mono text-xs text-primary-strong">{t.year}</span>
                <p className="mt-1 font-semibold">{t.title}</p>
                {i < steps.length - 1 && <span className="absolute -right-3 top-1/2 hidden h-px w-3 bg-border sm:block" aria-hidden />}
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {!full && <Button href="/company#founder">Read founder profile</Button>}
            <Button href={contact.founderLinkedin} external variant="ghost" arrow={false}>
              <Linkedin aria-hidden className="size-4 text-[#0A66C2]" /> Verified profile
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
