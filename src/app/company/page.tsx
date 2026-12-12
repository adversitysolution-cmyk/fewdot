import type { Metadata } from "next";
import Image from "next/image";
import { Target, Compass, HeartHandshake, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { Founder } from "@/components/Founder";
import { Vision } from "@/components/Vision";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { timeline, contact } from "@/lib/data";

export const metadata: Metadata = {
  title: "Company",
  description: "Fewdot's story — from a Bengaluru production house to a connected family of AI and business products.",
};

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="About Fewdot"
        title={<>A little story about <span className="text-gradient">our company.</span></>}
        body="Since 2013 Fewdot has shaped catalogues, campaigns and content for 100+ brands from our Bengaluru studio. Fewdot 2.0 carries that craft into software."
      />

      <section aria-labelledby="story" className="py-24 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="grid grid-cols-2 gap-3">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[24px]"><Image src="/fewdot/work/minus-one.jpg" alt="Minus One lifestyle editorial by Fewdot" fill sizes="25vw" className="object-cover" /></div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-[24px]"><Image src="/fewdot/work/delicious.jpg" alt="Delishaas food campaign by Fewdot" fill sizes="25vw" className="object-cover" /></div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-primary-strong">Who we are</p>
            <h2 id="story" className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Creative, enthusiastic — and obsessed with delivery.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Our studio has served over 100 brands and helped launch 20+ from the ground up, with brands using our e-commerce shoot space every day of the month.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Every member of our 35+ person team brings unique expertise. We approach each project with professionalism, clear communication and timely delivery — and that same discipline now shapes how we build products.
            </p>
            <p className="mt-6 flex items-center gap-2 text-sm font-medium"><MapPin aria-hidden className="size-4 text-primary-strong" /> Singasandra, Bengaluru</p>
          </Reveal>
        </div>
      </section>

      <section id="journey" aria-labelledby="journey-t" className="scroll-mt-24 bg-white py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Journey" title={<span id="journey-t">From visual arts to Fewdot 2.0.</span>} />
          <ol className="relative mt-14 grid gap-6 md:grid-cols-5">
            <span className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-indigo-200 via-primary to-emerald-400 md:block" aria-hidden />
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 0.08} className="relative">
                <span className="relative z-10 flex size-11 items-center justify-center rounded-full border-4 border-white bg-primary-strong font-mono text-xs font-semibold text-white shadow-md">{i + 1}</span>
                <p className="mt-5 font-mono text-sm text-primary-strong">{t.year}</p>
                <p className="mt-1 text-lg font-bold">{t.title}</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">{t.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Founder full />
      <Vision cta={false} />

      <section aria-labelledby="values" className="py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Mission & values" title={<span id="values">What we hold ourselves to.</span>} />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              [Compass, "Vision", "To create an enterprising space globally that imparts skills to job-seekers so they feel employable — and to generate employment for the talented, the skilled and the enthusiastic."],
              [Target, "Mission", "To broaden and deepen our reach while never compromising on timely delivery of quality creative solutions — and to keep growing our creative, technical and managerial skills."],
              [HeartHandshake, "Values", "Strong client relationships. Religious adherence to agreed turnaround times. Resources organised to meet every delivery timeline, with no excuses."],
            ].map(([Icon, t, b]) => {
              const I = Icon as typeof Compass;
              return (
                <StaggerItem key={t as string} className="card-hover rounded-[24px] border border-border bg-white p-8">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-indigo-50 text-primary-strong"><I aria-hidden className="size-6" /></span>
                  <h3 className="mt-6 text-xl font-bold">{t as string}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{b as string}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section id="careers" aria-labelledby="careers-t" className="scroll-mt-24 pb-24 md:pb-28">
        <div className="container-x">
          <Reveal className="relative grid overflow-hidden rounded-[32px] bg-ink text-white lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <p className="eyebrow text-indigo-300">Careers</p>
              <h2 id="careers-t" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Build the next chapter with us.</h2>
              <p className="mt-4 max-w-md leading-relaxed text-indigo-100/75">
                We&apos;re looking for photographers, stylists, designers and engineers who care about craft. Send your portfolio or profile and tell us what you&apos;d like to build.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={`mailto:${contact.email}?subject=Careers%20at%20Fewdot`} external variant="light">Send your profile</Button>
                <Button href="/contact" variant="outline-dark">Contact us</Button>
              </div>
            </div>
            <div className="relative min-h-[280px]">
              <Image src="/images/team-1.jpg" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/20 to-transparent" aria-hidden />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
