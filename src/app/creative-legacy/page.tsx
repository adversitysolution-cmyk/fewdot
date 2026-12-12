import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { ClientMarquee } from "@/components/ClientMarquee";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { services, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Creative Legacy",
  description: "Fewdot's production house: catalogue, creative imagery and video for 100+ brands since 2013.",
};

export default function LegacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Creative Legacy · Since 2013"
        title={<>We guide. We capture. <span className="text-gradient">We are a production house.</span></>}
        body="Fewdot serves the catalogue, creative imagery and video needs of online marketplaces, apparel labels, FMCG companies, real-estate firms, accessories businesses and hyper-local enterprises — in Bengaluru and beyond."
      >
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink px-6 py-6">
              <dd className="text-3xl font-bold">{s.value}{s.suffix}</dd>
              <dt className="mt-1 text-sm text-indigo-100/60">{s.label}</dt>
            </div>
          ))}
        </dl>
      </PageHero>

      <section id="portfolio" aria-labelledby="pf" className="scroll-mt-24 py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Portfolio" title={<span id="pf">All of our work. Quality and quantity, every project.</span>} />
          <div className="mt-12">
            <PortfolioGrid />
          </div>
        </div>
      </section>

      <section id="services" aria-labelledby="sv" className="scroll-mt-24 bg-white py-24 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Services"
            title={<span id="sv">Production, e-commerce and digital content — end to end.</span>}
            body="Studio services remain available. Confirm current availability and timelines with our team."
            action={<Button href="/contact" variant="accent">Book a shoot</Button>}
          />
          <Stagger className="mt-14 grid gap-5 lg:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.title} className="card-hover overflow-hidden rounded-[28px] border border-border bg-background/60">
                <div className="relative aspect-[16/10]">
                  <Image src={s.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" aria-hidden />
                  <h3 className="absolute bottom-5 left-6 text-2xl font-bold text-white">{s.title}</h3>
                </div>
                <ul className="divide-y divide-border p-2">
                  {s.items.map((i) => (
                    <li key={i.name} className="p-4">
                      <p className="font-semibold">{i.name}</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{i.body}</p>
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="clients" aria-labelledby="cl" className="scroll-mt-24 py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-primary-strong">Our clients</p>
            <h2 id="cl" className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">We work with brands — and help launch new ones.</h2>
            <p className="mt-4 text-lg text-muted-foreground">Clear communication, timely delivery and a seamless client experience on every project.</p>
          </Reveal>
        </div>
        <div className="mt-12"><ClientMarquee /></div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <Reveal className="grid gap-4 md:grid-cols-3">
            {[
              ["Seamless project management", "From brief to delivery with one accountable team and agreed turnaround times."],
              ["Multi-disciplinary expertise", "Creative direction, styling, photography, video, post and content under one roof."],
              ["Value-driven professionalism", "Top-notch work at competitive pricing — delivered without excuses."],
            ].map(([t, b]) => (
              <div key={t} className="rounded-[24px] bg-ink p-7 text-white">
                <p className="text-lg font-semibold">{t}</p>
                <p className="mt-2 leading-relaxed text-indigo-100/70">{b}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
