import { Button } from "./Button";
import { Reveal } from "./Reveal";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="pb-24 md:pb-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-ink px-8 py-16 text-white sm:px-14 sm:py-20">
            <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
            <div className="absolute -right-20 -top-20 size-96 rounded-full bg-primary/40 blur-[100px]" aria-hidden />
            <div className="absolute -bottom-24 left-1/3 size-80 rounded-full bg-emerald-500/20 blur-[100px]" aria-hidden />
            <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
              <div>
                <p className="eyebrow text-indigo-300">The next chapter</p>
                <h2 id="cta-title" className="mt-4 max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
                  Built with a creative past. <span className="text-gradient">Ready for useful new work.</span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/products" variant="primary">Explore products</Button>
                <Button href="/contact" variant="accent">Talk to Fewdot</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
