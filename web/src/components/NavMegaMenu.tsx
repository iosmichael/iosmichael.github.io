import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Lock, Play } from "lucide-react";
import { videoClips } from "../content/videos";
import { skills } from "../content/skills";
import type { NavIcon } from "./TopNav";
import type { ViewId } from "../lib/useHashRoute";

type Kind = "videos" | "skills";

/**
 * AIHero.dev-style hover mega-menu: a featured thumbnail + top-5 list.
 * Opens on hover/focus, navigates to the full view on click.
 */
export function NavMegaMenu({
  kind,
  label,
  zh,
  icon: Icon,
  iconClassName,
  active,
  align = "left",
  onNavigate,
}: {
  kind: Kind;
  label: string;
  zh: boolean;
  icon: NavIcon;
  iconClassName: string;
  active: boolean;
  align?: "left" | "right";
  onNavigate: (v: ViewId) => void;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const view: ViewId = kind;

  const openNow = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  const go = () => {
    setOpen(false);
    onNavigate(view);
  };

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocus={openNow}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        onClick={go}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-current={active ? "page" : undefined}
        className={`nav-item relative flex items-center gap-1.5 pb-1 text-[0.9375rem] font-medium transition-colors duration-150 ${
          active || open ? "text-ink" : "text-ink-soft hover:text-ink"
        }`}
      >
        <Icon size={17} strokeWidth={2.25} className={iconClassName} />
        <span lang={zh ? "zh" : undefined}>{label}</span>
        <span
          className={`absolute -bottom-px left-0 h-0.5 w-full origin-left rounded-full bg-vermilion transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            active ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="menu"
            className={`absolute top-full z-50 pt-3 ${align === "right" ? "right-0" : "left-0"}`}
          >
            <div className="w-[min(30rem,calc(100vw-3rem))] overflow-hidden rounded-lg border border-line bg-paper p-3 shadow-[var(--shadow-lift)]">
              {kind === "videos" ? (
                <VideosPanel onGo={go} />
              ) : (
                <SkillsPanel onGo={go} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --- Videos: autoplaying featured clip + top-5 titles --- */
function VideosPanel({ onGo }: { onGo: () => void }) {
  const featured = videoClips[0];
  const top = videoClips.slice(0, 5);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    void ref.current?.play().catch(() => {});
  }, []);

  return (
    <div>
      <div className="grid grid-cols-[7.5rem_1fr] gap-3">
        <button
          onClick={onGo}
          className="group relative aspect-[9/13] overflow-hidden rounded-md bg-surface"
        >
          <video
            ref={ref}
            src={featured.src}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
            <Play size={22} className="text-white" fill="white" />
          </span>
        </button>

        <ul className="flex flex-col gap-0.5">
          {top.map((c) => (
            <li key={c.id}>
              <button
                onClick={onGo}
                className="flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-surface"
              >
                <span className="font-display text-sm font-bold text-ink" lang="zh">
                  {c.title}
                </span>
                <span className="ml-auto shrink-0 text-xs text-ink-soft">{c.kind}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <FooterLink onGo={onGo} zhLabel="查看全部视频" enLabel="Browse all videos" />
    </div>
  );
}

/* --- Skills: featured gradient tile + top-5 slugs --- */
function SkillsPanel({ onGo }: { onGo: () => void }) {
  const featured = skills[0];
  const top = skills.slice(0, 5);

  return (
    <div>
      <div className="grid grid-cols-[7.5rem_1fr] gap-3">
        <button
          onClick={onGo}
          className="relative flex aspect-[9/13] flex-col justify-end overflow-hidden rounded-md p-3 text-left"
          style={{ background: "linear-gradient(150deg,#EE4D2A,#C026D3 60%,#2563EB)" }}
        >
          <span className="font-mono text-xs text-white/80">{featured.slug}</span>
          <span className="font-display text-lg font-bold leading-tight text-white">
            {featured.name}
          </span>
        </button>

        <ul className="flex flex-col gap-0.5">
          {top.map((s) => (
            <li key={s.slug}>
              <button
                onClick={onGo}
                className="flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-surface"
              >
                <span className="font-mono text-sm text-vermilion">{s.slug}</span>
                <span className="text-sm font-medium text-ink">{s.name}</span>
                {s.access === "private" && (
                  <Lock size={13} className="ml-auto shrink-0 text-ink-soft" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <FooterLink onGo={onGo} zhLabel="全部技能" enLabel="Browse all skills" />
    </div>
  );
}

function FooterLink({
  onGo,
  zhLabel,
  enLabel,
}: {
  onGo: () => void;
  zhLabel: string;
  enLabel: string;
}) {
  return (
    <button
      onClick={onGo}
      className="mt-2 flex w-full items-center justify-between rounded-md border-t border-line px-2.5 pt-3 text-sm font-semibold text-ink transition-colors hover:text-vermilion"
    >
      <span>
        <span lang="zh">{zhLabel}</span>
        <span className="ml-2 font-normal text-ink-soft">{enLabel}</span>
      </span>
      <ArrowUpRight size={16} />
    </button>
  );
}
