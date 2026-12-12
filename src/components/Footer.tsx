import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { Linkedin, Instagram, Facebook } from "./BrandIcons";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";
import { products, contact } from "@/lib/data";

const cols = [
  { title: "Products", links: products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })) },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company" },
      { label: "Founder", href: "/company#founder" },
      { label: "Vision & values", href: "/company#vision" },
      { label: "Journey", href: "/company#journey" },
      { label: "Careers", href: "/company#careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Creative Legacy",
    links: [
      { label: "Production House", href: "/creative-legacy#services" },
      { label: "E-commerce", href: "/creative-legacy#services" },
      { label: "Digital content", href: "/creative-legacy#services" },
      { label: "Portfolio", href: "/creative-legacy#portfolio" },
      { label: "Clients", href: "/creative-legacy#clients" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/resources" },
      { label: "Guides", href: "/resources#guides" },
      { label: "Solutions", href: "/solutions" },
      { label: "Help", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-indigo-100/80">
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo dark />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              From creating for brands to building the tools behind them.
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="eyebrow text-indigo-300">Fewdot Notes</p>
              <p className="mt-2 text-sm text-indigo-100/70">Product updates and original thinking. No invented claims.</p>
              <Newsletter />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-sm font-semibold text-white">{c.title}</p>
                <ul className="mt-4 space-y-1">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="inline-block py-1.5 text-sm transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-white/10 pt-8 text-sm md:grid-cols-3">
          <p className="flex gap-3"><MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-indigo-300" />{contact.address}</p>
          <a href={contact.phoneHref} className="flex items-center gap-3 hover:text-white md:justify-center"><Phone aria-hidden className="size-4 text-indigo-300" />{contact.phone}</a>
          <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-white md:justify-end"><Mail aria-hidden className="size-4 text-indigo-300" />{contact.email}</a>
        </div>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 pt-8 text-sm md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {contact.company} · Bengaluru, India</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {[
              ["Privacy", "/legal/privacy"],
              ["Terms", "/legal/terms"],
              ["AI policy", "/legal/ai-policy"],
              ["Refunds", "/legal/refunds"],
            ].map(([l, h]) => (
              <Link key={h} href={h} className="hover:text-white">{l}</Link>
            ))}
            <span className="flex items-center gap-1">
              {[
                [contact.linkedin, Linkedin, "LinkedIn"],
                [contact.instagram, Instagram, "Instagram"],
                [contact.facebook, Facebook, "Facebook"],
              ].map(([href, Icon, label]) => {
                const I = Icon as typeof Linkedin;
                return (
                  <a key={label as string} href={href as string} target="_blank" rel="noopener noreferrer" aria-label={`Fewdot on ${label}`} className="inline-flex size-10 items-center justify-center rounded-full hover:bg-white/10 hover:text-white">
                    <I aria-hidden className="size-4" />
                  </a>
                );
              })}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
