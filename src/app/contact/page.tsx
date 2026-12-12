import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { Linkedin, Instagram, Facebook } from "@/components/BrandIcons";
import { contact } from "@/lib/data";

export const metadata: Metadata = { title: "Contact", description: "Talk to Fewdot about studio shoots, products, partnerships or careers." };

export default function ContactPage() {
  const rows = [
    { Icon: Phone, label: "Call", value: contact.phone, href: contact.phoneHref },
    { Icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { Icon: MapPin, label: "Studio", value: contact.address, href: "https://maps.google.com/?q=Fewdot+Creative+Solutions+Singasandra+Bengaluru" },
    { Icon: Clock, label: "Hours", value: "Mon – Sat · 9:30 am – 7:00 pm IST" },
  ];
  return (
    <>
      <PageHero eyebrow="Talk to Fewdot" title={<>Let&apos;s make something <span className="text-gradient">useful together.</span></>} body="Book a studio shoot, ask about a product, or explore a partnership. A real person reads every message." />
      <section className="py-20 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <ul className="space-y-3">
              {rows.map(({ Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-primary-strong"><Icon aria-hidden className="size-5" /></span>
                    <span>
                      <span className="block text-sm text-muted-foreground">{label}</span>
                      <span className="block font-semibold leading-snug">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex gap-4 rounded-2xl border border-border bg-white p-5 transition-colors hover:border-indigo-200">{inner}</a>
                    ) : (
                      <div className="flex gap-4 rounded-2xl border border-border bg-white p-5">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 flex gap-2">
              {[[contact.linkedin, Linkedin, "LinkedIn"], [contact.instagram, Instagram, "Instagram"], [contact.facebook, Facebook, "Facebook"]].map(([h, I, l]) => {
                const Ico = I as typeof Linkedin;
                return (
                  <a key={l as string} href={h as string} target="_blank" rel="noopener noreferrer" aria-label={`Fewdot on ${l}`} className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-indigo-200 hover:bg-indigo-50">
                    <Ico className="size-5" />
                  </a>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
