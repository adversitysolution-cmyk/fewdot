import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { articles } from "@/lib/data";
import { bodies } from "@/lib/articles";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <>
      <article>
        <header className="bg-ink pt-[72px] text-white">
          <div className="container-x max-w-3xl py-16 md:py-20">
            <Link href="/resources" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-indigo-200 hover:text-white"><ArrowLeft aria-hidden className="size-4" /> All resources</Link>
            <p className="eyebrow mt-8 text-indigo-300">{a.kicker}</p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">{a.title}</h1>
            <p className="mt-5 flex items-center gap-2 text-sm text-indigo-100/70">{a.date} <span aria-hidden>·</span> <Clock aria-hidden className="size-3.5" /> {a.minutes} min read</p>
          </div>
        </header>
        <div className="container-x max-w-3xl">
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[28px]">
            <Image src={a.image} alt="" fill priority sizes="(min-width:768px) 768px, 100vw" className="object-cover" />
          </div>
          <div className="py-14 text-lg leading-[1.75] text-foreground/85">
            <p className="text-xl font-medium text-foreground">{a.excerpt}</p>
            {bodies[a.slug]?.map((b, i) => (
              <div key={i}>
                {b.h && <h2 className="mt-10 text-2xl font-bold tracking-tight text-foreground">{b.h}</h2>}
                <p className="mt-4">{b.p}</p>
              </div>
            ))}
          </div>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
