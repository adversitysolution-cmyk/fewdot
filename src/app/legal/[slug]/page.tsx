import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { contact } from "@/lib/data";

const docs: Record<string, { title: string; intro: string }> = {
  privacy: { title: "Privacy policy", intro: "How Fewdot collects, uses and protects personal information shared through this website and our products." },
  terms: { title: "Terms of use", intro: "The terms that govern use of the Fewdot website and preview products." },
  "ai-policy": { title: "AI policy", intro: "How Fewdot uses AI responsibly: human review, product fidelity, data boundaries and usage rights." },
  refunds: { title: "Refund policy", intro: "How refunds are handled for Fewdot studio services and, when available, product subscriptions." },
};

export function generateStaticParams() {
  return Object.keys(docs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return docs[slug] ? { title: docs[slug].title } : {};
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = docs[slug];
  if (!d) notFound();
  return (
    <>
      <header className="bg-ink pt-[72px] text-white">
        <div className="container-x max-w-3xl py-16">
          <p className="eyebrow text-indigo-300">Legal</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{d.title}</h1>
        </div>
      </header>
      <div className="container-x max-w-3xl py-14 text-lg leading-relaxed text-foreground/85">
        <p>{d.intro}</p>
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-base text-amber-900">
          This policy is being finalised and will be published here once reviewed. For questions in the meantime, contact{" "}
          <a className="font-semibold underline" href={`mailto:${contact.email}`}>{contact.email}</a> or visit the{" "}
          <Link className="font-semibold underline" href="/contact">contact page</Link>.
        </div>
      </div>
    </>
  );
}
