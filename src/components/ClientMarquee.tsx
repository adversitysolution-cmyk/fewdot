import Image from "next/image";
import { clients } from "@/lib/data";

export function ClientMarquee() {
  const row = [...clients, ...clients];
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul className="flex w-max animate-marquee items-center gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center">
        {row.map((c, i) => (
          <li
            key={i}
            aria-hidden={i >= clients.length}
            className="flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl border border-border bg-white px-5 motion-reduce:[&:nth-child(n+29)]:hidden"
          >
            <Image
              src={c.src}
              alt={i < clients.length ? c.name : ""}
              width={300}
              height={104}
              className="h-auto max-h-12 w-auto object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
