import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { legacy } from "@/lib/data";
import { SectionHeading } from "../SectionHeading";
import { Button } from "../Button";
import { Stagger, StaggerItem } from "../Reveal";

const picks = [0, 1, 4, 5, 2]; // Breakbounce, Swiggy, Loom & Spin, FanCode, Dream11
const layout = [
  "col-span-2 row-span-2 lg:col-span-2 lg:row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
];

export function LegacyShowcase() {
  return (
    <section aria-labelledby="legacy-title" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow="Creative legacy"
          title={<span id="legacy-title">The work that brought us here.</span>}
          body="Apparel campaigns, food stories, catalogues and digital content for brands across India — shot in our Bengaluru studio."
          action={<Button href="/creative-legacy" variant="light">Explore the archive</Button>}
        />
        <Stagger className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-3 sm:auto-rows-[260px] lg:grid-cols-4 lg:gap-4">
          {picks.map((idx, i) => {
            const w = legacy[idx];
            return (
              <StaggerItem key={w.title} className={layout[i]}>
                <Link href="/creative-legacy#portfolio" className="group relative block size-full overflow-hidden rounded-[22px] bg-ink-2">
                  <Image
                    src={w.image}
                    alt={`${w.title} — ${w.tag} by Fewdot`}
                    fill
                    sizes={i === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"}
                    className={clsx("object-cover transition-transform duration-700 ease-out group-hover:scale-105", i === 0 ? "object-top" : "object-center")}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" aria-hidden />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-white/70">0{i + 1} · {w.tag}</p>
                      <p className={clsx("mt-1 font-semibold", i === 0 ? "text-2xl" : "text-lg")}>{w.title}</p>
                    </div>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-white group-hover:text-foreground">
                      <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
