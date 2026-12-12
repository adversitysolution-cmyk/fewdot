import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ArticleCard } from "@/components/Resources";
import { Stagger, StaggerItem, Reveal } from "@/components/Reveal";
import { articles } from "@/lib/data";
import { Newsletter } from "@/components/Newsletter";

export const metadata: Metadata = { title: "Resources", description: "Perspectives, field guides and company updates from Fewdot." };

export default function ResourcesPage() {
  const [lead, ...rest] = articles;
  return (
    <>
      <PageHero eyebrow="Ideas & updates" title={<>Follow the thinking <span className="text-gradient">behind the work.</span></>} body="Perspectives on creative systems, practical field guides and honest company updates." />
      <section className="py-24">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <Reveal className="lg:col-span-2"><ArticleCard a={lead} /></Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-between gap-6 rounded-[28px] bg-ink p-8 text-white">
            <div>
              <p className="eyebrow text-indigo-300">Fewdot Notes</p>
              <p className="mt-3 text-2xl font-bold leading-snug">Product updates and original thinking. No invented claims.</p>
            </div>
            <Newsletter />
          </Reveal>
        </div>
        <div id="guides" className="container-x mt-20 scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight">Guides & perspectives</h2>
          <Stagger className="mt-8 grid gap-8 md:grid-cols-2">
            {rest.map((a) => (
              <StaggerItem key={a.slug}><ArticleCard a={a} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
