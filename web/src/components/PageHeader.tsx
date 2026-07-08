import type { ReactNode } from "react";

/** Consistent page intro across the non-story views. */
export function PageHeader({
  zhTitle,
  enTitle,
  intro,
  children,
}: {
  zhTitle: string;
  enTitle: string;
  intro: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mx-auto max-w-6xl px-6 pt-20 pb-10 md:pt-28">
      <p className="text-sm font-medium text-vermilion">{enTitle}</p>
      <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,5.25rem)] font-bold leading-[1.03] tracking-[-0.02em]">
        <span lang="zh">{zhTitle}</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-ink-soft">{intro}</p>
      {children}
    </header>
  );
}
