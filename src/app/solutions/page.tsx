import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import clsx from "clsx";
import { solutions, productBySlug } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { ProductIcon } from "@/components/ProductIcon";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Fewdot solutions for commerce, creative teams, sales, people ops and IT & security.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={<>Built around <span className="text-gradient">real work.</span></>}
        body="A decade inside brand, studio and sales operations showed us where teams lose time. Each solution pairs the right Fewdot products with that work."
      >
        <nav aria-label="Jump to solution" className="mt-10 flex flex-wrap gap-2">
          {solutions.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-white/15 bg-white/5 px-4 text-sm font-medium text-indigo-100 transition-colors hover:bg-white/10 hover:text-white">
              {s.label}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="py-12 md:py-20">
        {solutions.map((s, i) => (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-t`} className="scroll-mt-24 py-12 md:py-16">
            <div className={clsx("container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16")}>
              <Reveal className={clsx("relative aspect-[5/4] overflow-hidden rounded-[28px] bg-muted", i % 2 && "lg:order-2")}>
                <Image src={s.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </Reveal>
              <Reveal delay={0.1}>
                <p className="font-mono text-sm text-primary-strong">0{i + 1} · {s.label}</p>
                <h2 id={`${s.slug}-t`} className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{s.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{s.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3"><Check aria-hidden className="size-4 text-accent" />{p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-2">
                  {s.products.map((slug) => {
                    const p = productBySlug(slug)!;
                    return (
                      <Link key={slug} href={`/products/${slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-white px-3 pr-4 text-sm font-semibold transition-colors hover:border-indigo-200 hover:bg-indigo-50">
                        <span className={clsx("flex size-7 items-center justify-center rounded-full bg-gradient-to-br text-white", p.hue)}>
                          <ProductIcon icon={p.icon} className="size-3.5" />
                        </span>
                        {p.name}
                      </Link>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
