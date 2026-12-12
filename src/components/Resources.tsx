import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { articles } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { Button } from "./Button";
import { Stagger, StaggerItem } from "./Reveal";

export function ArticleCard({ a }: { a: (typeof articles)[number] }) {
  return (
    <Link href={`/resources/${a.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] bg-muted">
        <Image src={a.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur">{a.kicker}</span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{a.date}</span>
          <span aria-hidden>·</span>
          <Clock aria-hidden className="size-3.5" /> {a.minutes} min read
        </p>
        <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-primary-strong">{a.title}</h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">{a.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary-strong">
          Read article <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function Resources() {
  return (
    <section aria-labelledby="resources-title" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Ideas & updates"
          title={<span id="resources-title">Follow the thinking behind the work.</span>}
          action={<Button href="/resources" variant="ghost">View resources</Button>}
        />
        <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
          {articles.map((a) => (
            <StaggerItem key={a.slug}>
              <ArticleCard a={a} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
