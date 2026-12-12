import clsx from "clsx";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  body,
  dark,
  center,
  action,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: ReactNode;
  dark?: boolean;
  center?: boolean;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "flex flex-col gap-6",
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <Reveal className={clsx("max-w-3xl", center && "mx-auto")}>
        <p className={clsx("eyebrow mb-4 flex items-center gap-3", center && "justify-center", dark ? "text-indigo-300" : "text-primary-strong")}>
          <span className={clsx("h-px w-8", dark ? "bg-indigo-400/60" : "bg-primary/60")} aria-hidden />
          {eyebrow}
        </p>
        <h2 className={clsx("text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl", dark ? "text-white" : "text-foreground")}>
          {title}
        </h2>
        {body && (
          <p className={clsx("mt-5 max-w-2xl text-lg leading-relaxed", dark ? "text-indigo-100/75" : "text-muted-foreground", center && "mx-auto")}>
            {body}
          </p>
        )}
      </Reveal>
      {action && <Reveal delay={0.1}>{action}</Reveal>}
    </div>
  );
}
