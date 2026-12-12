import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, ShieldCheck, Users2 } from "lucide-react";
import clsx from "clsx";
import { products, productBySlug } from "@/lib/data";
import { ProductIcon } from "@/components/ProductIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { CommerceStudio } from "@/components/CommerceStudio";
import { ProductMock } from "@/components/ProductMock";
import { CtaBand } from "@/components/CtaBand";
import { WaitlistForm } from "@/components/WaitlistForm";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return { title: p.name, description: p.description };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pt-[72px] text-white">
        <div className="absolute inset-0 -z-10 grid-bg [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden />
        <div className={clsx("absolute -right-32 top-10 -z-10 size-[480px] rounded-full bg-gradient-to-br opacity-40 blur-[120px]", p.hue)} aria-hidden />
        <div className="container-x grid items-center gap-14 py-16 md:py-24 lg:grid-cols-2">
          <Reveal>
            <Link href="/products" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-indigo-200 hover:text-white">
              <ArrowLeft aria-hidden className="size-4" /> All products
            </Link>
            <div className="mt-6 flex items-center gap-3">
              <span className={clsx("flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg", p.hue)}>
                <ProductIcon icon={p.icon} className="size-7" />
              </span>
              <div>
                <p className="eyebrow text-indigo-300">{p.category}</p>
                <StatusBadge status={p.status} dark className="mt-1" />
              </div>
            </div>
            <h1 className="mt-6 text-5xl font-bold leading-[1.03] tracking-tight sm:text-6xl">{p.name}</h1>
            <p className="mt-4 text-2xl font-medium text-gradient">{p.tagline}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-indigo-100/75">{p.description}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#access">Request early access</Button>
              <Button href="/contact" variant="outline-dark">Talk to Fewdot</Button>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <ProductMock product={p} />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="features" className="py-24 md:py-28">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-primary-strong">What it&apos;s designed to do</p>
            <h2 id="features" className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Focused features, nothing extra.</h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.features.map((f, i) => (
              <StaggerItem key={f.title} className="card-hover rounded-[24px] border border-border bg-white p-7">
                <span className="font-mono text-sm text-primary-strong">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{f.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {p.slug === "ai-commerce-studio" && <CommerceStudio compact />}

      <section className={p.slug === "ai-commerce-studio" ? "py-24 md:py-28" : "pb-24 md:pb-28"}>
        <div className="container-x grid gap-4 lg:grid-cols-2">
          <Reveal className="rounded-[28px] border border-border bg-white p-8 sm:p-10">
            <Users2 aria-hidden className="size-7 text-primary-strong" />
            <h2 className="mt-5 text-2xl font-bold tracking-tight">Who it&apos;s for</h2>
            <ul className="mt-5 space-y-3">
              {p.audience.map((a) => (
                <li key={a} className="flex items-center gap-3"><Check aria-hidden className="size-4 text-accent" />{a}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[28px] bg-ink p-8 text-white sm:p-10">
            <ShieldCheck aria-hidden className="size-7 text-emerald-300" />
            <h2 className="mt-5 text-2xl font-bold tracking-tight">How we build it</h2>
            <ul className="mt-5 space-y-3 text-indigo-100/85">
              {p.principles.map((a) => (
                <li key={a} className="flex items-center gap-3"><Check aria-hidden className="size-4 text-emerald-300" />{a}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="access" aria-labelledby="access-title" className="scroll-mt-24 pb-24 md:pb-28">
        <div className="container-x">
          <Reveal className="grid items-center gap-10 rounded-[32px] border border-border bg-gradient-to-br from-white to-indigo-50 p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-primary-strong">Early access</p>
              <h2 id="access-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Be first to try {p.name}.</h2>
              <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                {p.name} is currently in <strong className="font-semibold text-foreground">{p.status.toLowerCase()}</strong>. Leave your details and we&apos;ll reach out when access opens — no spam, no invented timelines.
              </p>
            </div>
            <WaitlistForm product={p.name} />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="more" className="border-t border-border bg-white py-20">
        <div className="container-x">
          <h2 id="more" className="text-2xl font-bold tracking-tight">More from the ecosystem</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/products/${o.slug}`} className="card-hover flex items-center gap-4 rounded-[20px] border border-border bg-background/60 p-5 hover:bg-white">
                <span className={clsx("flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white", o.hue)}>
                  <ProductIcon icon={o.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">{o.name}</span>
                  <span className="block text-sm text-muted-foreground">{o.status}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="bg-white pt-4"><CtaBand /></div>
    </>
  );
}
