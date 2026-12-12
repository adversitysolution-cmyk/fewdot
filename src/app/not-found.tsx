import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-ink pt-[72px] text-white">
      <div className="absolute inset-0 -z-10 grid-bg" aria-hidden />
      <div className="container-x text-center">
        <p className="font-mono text-sm text-indigo-300">404</p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">This page is out of frame.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-indigo-100/75">The link may be old, or the page may have moved during Fewdot&apos;s redesign.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/products" variant="outline-dark">Explore products</Button>
        </div>
      </div>
    </section>
  );
}
