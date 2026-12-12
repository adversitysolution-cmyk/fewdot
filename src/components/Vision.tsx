import { Reveal } from "./Reveal";
import { Button } from "./Button";

export function Vision({ cta = true }: { cta?: boolean }) {
  return (
    <section id="vision" aria-labelledby="vision-title" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-indigo-600 via-primary-strong to-violet-700 py-24 text-white md:py-32">
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
      <div className="absolute -left-20 top-0 size-96 rounded-full bg-fuchsia-400/30 blur-[100px]" aria-hidden />
      <div className="absolute -right-20 bottom-0 size-96 rounded-full bg-emerald-400/20 blur-[100px]" aria-hidden />
      <div className="container-x relative text-center">
        <Reveal>
          <p className="eyebrow text-indigo-100">Our vision</p>
          <h2 id="vision-title" className="mx-auto mt-6 max-w-5xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Technology should make room for better judgment — not replace it.
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-indigo-100/85">
            We build tools that remove repetitive work so people can spend more time on taste, strategy and care — the parts of the job that make work worth doing.
          </p>
          {cta && (
            <div className="mt-10 flex justify-center">
              <Button href="/company#vision" variant="light">Explore our vision</Button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
