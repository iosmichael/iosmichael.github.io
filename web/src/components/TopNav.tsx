import { useState } from "react";
import type { ComponentType } from "react";
import { Menu, X, BookOpen } from "lucide-react";
import { profile } from "../content/profile";
import { NavMegaMenu } from "./NavMegaMenu";
import type { ViewId } from "../lib/useHashRoute";

type NavIconProps = { size?: number | string; strokeWidth?: number | string; className?: string };
export type NavIcon = ComponentType<NavIconProps>;

/* 视频 · Elgato mark. Paints with currentColor (solid at rest; shimmers on hover). */
function VideoGlyph({ size = 24, className }: NavIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <path
        fill="currentColor"
        d="m13.8818 8.3964 0.0261 0.0196 9.9494 5.7172c-0.4884 2.729 -1.9196 5.2223 -4.0384 7.0253A11.9262 11.9262 0 0 1 12.097 24c-3.1925 0 -6.1939 -1.2477 -8.4527 -3.5144C1.3868 18.2188 0.1427 15.2044 0.1427 12c0 -3.2042 1.244 -6.2187 3.5015 -8.4854C5.9019 1.248 8.9032 0 12.097 0c2.4394 0 4.7847 0.7333 6.783 2.1187 1.9526 1.354 3.4466 3.2357 4.3227 5.4422 0.1112 0.2829 0.2149 0.5736 0.3051 0.8657l-2.1255 1.2359a9.4924 9.4924 0 0 0 -0.2619 -0.8694c-1.354 -3.8303 -4.9813 -6.4048 -9.0237 -6.4048C6.8171 2.3883 2.522 6.7005 2.522 12c0 5.2995 4.295 9.6115 9.5748 9.6115 2.052 0 4.0084 -0.6442 5.6596 -1.8647 1.6172 -1.1955 2.8036 -2.8337 3.4309 -4.7364l0.0065 -0.0419L9.5906 8.3048v7.2256l4.0004 -2.3138 2.06 1.1811 -5.9962 3.4688 -2.12 -1.2126V7.1943l2.1174 -1.2245 4.2309 2.4279 -0.0013 -0.0013"
      />
    </svg>
  );
}

/* 黑客松 · event/calendar mark. */
function HackathonGlyph({ size = 24, className }: NavIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M12.725 17.275Q12 16.55 12 15.5t.725-1.775T14.5 13t1.775.725T17 15.5t-.725 1.775T14.5 18t-1.775-.725M5 22q-.825 0-1.412-.587T3 20V6q0-.825.588-1.412T5 4h1V3q0-.425.288-.712T7 2t.713.288T8 3v1h8V3q0-.425.288-.712T17 2t.713.288T18 3v1h1q.825 0 1.413.588T21 6v14q0 .825-.587 1.413T19 22zm0-2h14V10H5z"
      />
    </svg>
  );
}

/* Agent Skills · ai-recommend mark (32-unit artwork). */
function SkillsGlyph({ size = 24, className }: NavIconProps) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M18 20v-2h1v-7h-1V9h4v2h-1v7h1v2zm-3.5 0h2L13 9h-3L6.503 20h2l.601-2h4.778zm-4.794-4l1.628-5.411l.256-.003L13.264 16zm16.511 5l-1.787 3.621l-3.996.58l2.892 2.82L22.643 32l3.574-1.879L29.791 32l-.683-3.98L32 25.202l-3.996-.581z"
      />
      <path fill="currentColor" d="M17 30H0V0h30v17h-2V2H2v26h15z" />
    </svg>
  );
}

type NavItem = { id: ViewId; zh: string; en: string; icon: NavIcon };

const ITEMS: NavItem[] = [
  { id: "hackathons", zh: "黑客松", en: "Hackathons", icon: HackathonGlyph },
  { id: "skills", zh: "Agent Skills", en: "Agent Skills", icon: SkillsGlyph },
  { id: "videos", zh: "视频", en: "Videos", icon: VideoGlyph },
  { id: "stories", zh: "故事", en: "Stories", icon: BookOpen },
];

const iconClass = (id: ViewId) => `nav-icon metal-${id}`;

// Metallic gradients referenced by the icons ONLY on hover (see globals.css).
// A white glint sweeps diagonally; `box` matches each icon's viewBox so the
// sweep spans the whole glyph.
const GRADS = [
  { id: "videos", base: "#2563EB", light: "#93B4FF", dur: "2.4s", box: 24 },
  { id: "hackathons", base: "#F59E0B", light: "#FFD98A", dur: "2.4s", box: 24 },
  { id: "skills", base: "#C026D3", light: "#EC8CF5", dur: "2.4s", box: 32 },
  { id: "stories", base: "#EE4D2A", light: "#FF9E7A", dur: "2.4s", box: 24 },
];

function NavShimmerDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute h-0 w-0">
      <defs>
        {GRADS.map((g) => {
          const t = g.box + 6;
          return (
            <linearGradient
              key={g.id}
              id={`shimmer-${g.id}`}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2={g.box}
              y2={g.box}
            >
              <stop offset="0" stopColor={g.base} />
              <stop offset="0.42" stopColor={g.base} />
              <stop offset="0.5" stopColor="#ffffff" />
              <stop offset="0.58" stopColor={g.light} />
              <stop offset="1" stopColor={g.base} />
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                values={`${-t} ${-t};${t} ${t}`}
                dur={g.dur}
                repeatCount="indefinite"
              />
            </linearGradient>
          );
        })}
      </defs>
    </svg>
  );
}

export function TopNav({
  view,
  onNavigate,
}: {
  view: ViewId;
  onNavigate: (v: ViewId) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <NavShimmerDefs />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          onClick={() => onNavigate("home")}
          className="font-display text-lg font-bold tracking-tight"
        >
          {profile.nameEn}
          <span className="ml-2 text-ink-soft" lang="zh">
            {profile.nameZh}
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {ITEMS.map((item) => {
            const active = view === item.id;
            const zh = item.id !== "skills";
            const Icon = item.icon;

            if (item.id === "videos" || item.id === "skills") {
              return (
                <NavMegaMenu
                  key={item.id}
                  kind={item.id}
                  label={item.zh}
                  zh={zh}
                  icon={item.icon}
                  iconClassName={iconClass(item.id)}
                  active={active}
                  align={item.id === "skills" ? "right" : "left"}
                  onNavigate={onNavigate}
                />
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                aria-current={active ? "page" : undefined}
                className={`nav-item relative flex items-center gap-1.5 pb-1 text-[0.9375rem] font-medium transition-colors duration-150 ${
                  active ? "text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                <Icon size={17} strokeWidth={2.25} className={iconClass(item.id)} />
                <span lang="zh">{item.zh}</span>
                <span
                  className={`absolute -bottom-px left-0 h-0.5 w-full origin-left rounded-full bg-vermilion transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="hidden rounded-md bg-vermilion px-4 py-2 text-sm font-bold text-on-accent shadow-[var(--shadow-accent-glow)] transition-colors duration-150 hover:bg-vermilion-deep sm:inline-block"
          >
            合作 · Contact
          </a>
          <button
            className="md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-line bg-paper px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {ITEMS.map((item) => {
              const active = view === item.id;
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onNavigate(item.id);
                      setOpen(false);
                    }}
                    aria-current={active ? "page" : undefined}
                    className={`nav-item flex w-full items-center gap-3 rounded-md px-3 py-3 text-left transition-colors ${
                      active ? "bg-surface text-ink" : "text-ink-soft hover:bg-surface"
                    }`}
                  >
                    <Icon size={20} strokeWidth={2.25} className={`${iconClass(item.id)} shrink-0`} />
                    <span
                      className="font-display text-lg font-bold"
                      lang={item.id === "skills" ? undefined : "zh"}
                    >
                      {item.zh}
                    </span>
                    <span className="text-sm text-ink-soft">{item.en}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <a
            href={`mailto:${profile.email}`}
            className="mt-3 block rounded-md bg-vermilion px-4 py-3 text-center font-bold text-on-accent"
          >
            合作 · Contact
          </a>
        </nav>
      )}
    </header>
  );
}
