import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { products } from "@/lib/data";
import { ProductIcon } from "../ProductIcon";
import { StatusBadge } from "../StatusBadge";
import { SectionHeading } from "../SectionHeading";
import { Stagger, StaggerItem } from "../Reveal";
import { Button } from "../Button";

// Bento layout: varied spans on a 6-col grid (4 → 2 → 1 responsive).
const spans = [
  "md:col-span-3 lg:col-span-2",
  "md:col-span-3 lg:col-span-2",
  "md:col-span-3 lg:col-span-2",
  "md:col-span-3 lg:col-span-2",
  "md:col-span-3 lg:col-span-2",
  "md:col-span-6 lg:col-span-2 lg:row-span-1",
];

export function ProductsBento() {
  const featured = products.find((p) => p.slug === "ai-commerce-studio")!;
  const rest = products.filter((p) => p.slug !== featured.slug);
  return (
    <section aria-labelledby="ecosystem" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="The product ecosystem"
          title={<span id="ecosystem">Six focused products. Designed to stand on their own.</span>}
          body="Shared identity, independent product data. Start with one — connect more when you're ready."
          action={<Button href="/products" variant="ghost">See all products</Button>}
        />

        <Stagger className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* Featured card */}
          <StaggerItem className="md:col-span-6 lg:col-span-4 lg:row-span-2">
            <Link
              href={`/products/${featured.slug}`}
              className="group relative flex h-full min-h-[440px] flex-col justify-between overflow-hidden rounded-[28px] bg-ink p-7 text-white sm:p-9"
            >
              <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
              <div className="absolute -right-24 -top-24 size-80 rounded-full bg-fuchsia-500/30 blur-[90px]" aria-hidden />
              <div className="absolute -bottom-24 left-10 size-72 rounded-full bg-indigo-500/30 blur-[90px]" aria-hidden />
              <div className="relative flex items-start justify-between gap-4">
                <span className={clsx("flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white", featured.hue)}>
                  <ProductIcon icon={featured.icon} className="size-6" />
                </span>
                <StatusBadge status={featured.status} dark />
              </div>
              <div className="relative mt-8 grid items-end gap-8 sm:grid-cols-2">
                <div>
                  <p className="eyebrow text-indigo-300">{featured.category}</p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{featured.name}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-indigo-100/75">{featured.description.split("—")[0]}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-200 transition-colors group-hover:text-white">
                    Explore product <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5" aria-hidden>
                  {["from-slate-100 to-slate-200", "from-amber-200 to-rose-300", "from-indigo-300 to-violet-400", "from-emerald-200 to-teal-300"].map((g, i) => (
                    <div key={g} className={clsx("relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br transition-transform duration-500", g, i % 2 ? "group-hover:-translate-y-1" : "group-hover:translate-y-1")}>
                      <Image src="/images/ecom-1.jpg" alt="" fill sizes="160px" className="object-cover mix-blend-multiply" />
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          </StaggerItem>

          {rest.map((p, i) => (
            <StaggerItem key={p.slug} className={spans[i]}>
              <Link
                href={`/products/${p.slug}`}
                className="card-hover group flex h-full min-h-[212px] flex-col rounded-[24px] border border-border bg-background/60 p-6 hover:border-indigo-200 hover:bg-white"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={clsx("flex size-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md", p.hue)}>
                    <ProductIcon icon={p.icon} className="size-5" />
                  </span>
                  <StatusBadge status={p.status} />
                </div>
                <p className="eyebrow mt-6 text-muted-foreground">{p.category}</p>
                <h3 className="mt-1.5 text-xl font-bold tracking-tight">{p.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.short}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary-strong">
                  Explore product <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
