import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { products } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { ProductIcon } from "@/components/ProductIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { CommerceStudio } from "@/components/CommerceStudio";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Products",
  description: "Six focused Fewdot products across AI & creative, communication & security, and business operations.",
};

const groups = ["AI & Creative", "Communication & Security", "Business Operations"] as const;

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="The product ecosystem"
        title={<>Six products. <span className="text-gradient">One practical point of view.</span></>}
        body="Each product stands on its own with independent data, and shares one identity when you connect them. Every status is labelled honestly."
      >
        <div className="mt-10 flex flex-wrap gap-2">
          {(["Preview", "In development", "Concept preview", "Scope review"] as const).map((s) => (
            <StatusBadge key={s} status={s} dark />
          ))}
        </div>
      </PageHero>

      {groups.map((g) => (
        <section key={g} aria-labelledby={g} className="border-b border-border py-16 md:py-20 last-of-type:border-0">
          <div className="container-x grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="eyebrow text-primary-strong">Category</p>
              <h2 id={g} className="mt-2 text-2xl font-bold tracking-tight">{g}</h2>
            </div>
            <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-9">
              {products
                .filter((p) => p.category === g)
                .map((p) => (
                  <StaggerItem key={p.slug}>
                    <Link href={`/products/${p.slug}`} className="card-hover group flex h-full flex-col rounded-[24px] border border-border bg-white p-7 hover:border-indigo-200">
                      <div className="flex items-start justify-between gap-3">
                        <span className={clsx("flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md", p.hue)}>
                          <ProductIcon icon={p.icon} className="size-6" />
                        </span>
                        <StatusBadge status={p.status} />
                      </div>
                      <h3 className="mt-6 text-2xl font-bold tracking-tight">{p.name}</h3>
                      <p className="mt-1 font-medium text-foreground/80">{p.tagline}</p>
                      <p className="mt-3 leading-relaxed text-muted-foreground">{p.description}</p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-primary-strong">
                        Explore {p.name} <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </StaggerItem>
                ))}
            </Stagger>
          </div>
        </section>
      ))}

      <CommerceStudio />
      <Faq />
      <CtaBand />
    </>
  );
}
