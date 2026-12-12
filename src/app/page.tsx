import { Hero } from "@/components/home/Hero";
import { Proof } from "@/components/home/Proof";
import { ThenNow } from "@/components/home/ThenNow";
import { ProductsBento } from "@/components/home/ProductsBento";
import { CommerceStudio } from "@/components/CommerceStudio";
import { SolutionsTabs } from "@/components/SolutionsTabs";
import { LegacyShowcase } from "@/components/home/LegacyShowcase";
import { Founder } from "@/components/Founder";
import { Vision } from "@/components/Vision";
import { Resources } from "@/components/Resources";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <ThenNow />
      <ProductsBento />
      <CommerceStudio />
      <SolutionsTabs />
      <LegacyShowcase />
      <Founder />
      <Vision />
      <Resources />
      <Faq />
      <CtaBand />
    </>
  );
}
