import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ArrowRight, Mail, Linkedin, Github, MapPin } from "lucide-react";
import { profile } from "../content/profile";
import { WechatChannelsIcon, XiaohongshuIcon, XIcon } from "../components/BrandIcons";
import { events } from "../content/events";
import { resources, partners } from "../content/resources";
import type { ViewId } from "../lib/useHashRoute";

const EASE = [0.16, 1, 0.3, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, delay, ease: EASE },
});

export function HomeView({ onNavigate }: { onNavigate: (v: ViewId) => void }) {
  return (
    <div>
      <Hero />
      <Upcoming onNavigate={onNavigate} />
      <Partners onNavigate={onNavigate} />
      <Resources />
    </div>
  );
}

/* ---------------- Hero (natural height, clean paper background) ---------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 pt-10 pb-10 md:grid-cols-[0.82fr_1.18fr] md:gap-10 md:pt-14 md:pb-0">
        {/* LEFT — portrait grounded to the section's bottom border ("landed", not floating) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative order-1 flex items-end justify-center self-end md:justify-start"
        >
          <img
            src="/images/gallery/official_image.png"
            alt="Chelsey Huang — portrait"
            className="relative block w-auto max-h-[40vh] object-contain object-bottom drop-shadow-[0_20px_40px_rgba(25,24,23,0.20)] md:max-h-[62vh]"
          />
        </motion.div>

        {/* RIGHT — the big statement */}
        <div className="order-2 self-center pb-6 md:pb-16">
          <motion.p {...rise(0.05)} className="text-sm font-medium text-vermilion">
            <span lang="zh">AI × 创业</span> · Building in public
          </motion.p>

          <motion.h1
            {...rise(0.12)}
            className="mt-4 font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.025em]"
          >
            Become
            <br />a <span className="font-black text-vermilion">Real</span> Builder
          </motion.h1>

          <motion.p
            {...rise(0.2)}
            className="mt-4 font-display text-2xl font-light text-ink-soft md:text-3xl"
          >
            with {profile.nameEn}
            <span className="ml-2 text-ink-soft/70" lang="zh">
              黄小茜
            </span>
          </motion.p>

          <motion.p {...rise(0.28)} className="mt-6 max-w-lg text-ink-soft" lang="zh">
            {profile.bio}
          </motion.p>

          <motion.div {...rise(0.36)} className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3">
              {(
                [
                  { href: profile.links.wechatChannels, label: "视频号 · WeChat Channels", Icon: WechatChannelsIcon },
                  { href: profile.links.xiaohongshu, label: "小红书 · Xiaohongshu", Icon: XiaohongshuIcon },
                  { href: profile.links.x, label: "X", Icon: XIcon },
                ] as const
              ).map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="rounded-[13px] shadow-[0_6px_16px_rgba(25,24,23,0.14)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Icon size={44} className="block rounded-[13px]" />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md border border-line px-6 py-3.5 font-semibold text-ink transition-colors duration-150 hover:border-ink"
            >
              合作 · Contact
            </a>
          </motion.div>

          <motion.div {...rise(0.44)} className="mt-8 flex items-center gap-5 text-ink-soft">
            <span className="flex items-center gap-1.5 text-sm font-medium">
              <MapPin size={16} className="text-vermilion" />
              {profile.location}
            </span>
            <span className="h-4 w-px bg-line" />
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-ink">
              <Mail size={20} />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-ink">
              <Linkedin size={20} />
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-ink">
              <Github size={20} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Upcoming events ---------------- */
function Upcoming({ onNavigate }: { onNavigate: (v: ViewId) => void }) {
  const sorted = [...events].sort((a) => (a.status === "upcoming" ? -1 : 1));
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHead
          zh="最新活动"
          en="What's next"
          action={{ label: "全部活动 · Hackathons", onClick: () => onNavigate("hackathons") }}
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {sorted.slice(0, 2).map((e, i) => (
            <motion.a
              key={e.id}
              {...inView(i * 0.08)}
              href={e.href ?? "#/hackathons"}
              className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-lg p-7 text-white"
              style={{ background: e.gradient }}
            >
              {/* Luma event as the card background */}
              {e.lumaSlug && (
                <iframe
                  src={`https://lu.ma/embed/event/${e.lumaSlug}/simple${e.tk ? `?tk=${e.tk}` : ""}`}
                  title={e.title}
                  loading="lazy"
                  scrolling="no"
                  tabIndex={-1}
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 w-full"
                  style={{ height: 440, border: 0 }}
                />
              )}
              {/* Legibility scrim over the iframe */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/45" />

              <span className="absolute left-5 top-5 z-10 flex items-center gap-2 text-sm font-medium">
                <span className="rounded-full bg-black/40 px-2.5 py-1 backdrop-blur">
                  {e.status === "upcoming" ? "即将举行" : "已举办"}
                </span>
                <span className="rounded-full bg-black/40 px-2.5 py-1 backdrop-blur">
                  {e.date}
                </span>
              </span>
              <h3 className="relative z-10 font-display text-3xl font-bold tracking-tight">{e.title}</h3>
              <p className="relative z-10 mt-1 text-white/85" lang="zh">
                {e.zhTitle} · {e.place}
              </p>
              <span className="relative z-10 mt-3 inline-flex items-center gap-1 text-sm font-semibold">
                了解详情
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Partners & ventures marquee ---------------- */
function Partners({ onNavigate }: { onNavigate: (v: ViewId) => void }) {
  const reduce = useReducedMotion();
  const row = [...partners, ...partners]; // doubled for a seamless loop
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHead
          zh="合作与孵化"
          en="Ventures & partners"
          action={{ label: "背后的故事 · Stories", onClick: () => onNavigate("stories") }}
        />
      </div>
      <div className="relative overflow-hidden py-2" aria-label="Partner companies and incubated projects">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" />
        <motion.div
          className="flex w-max gap-4 px-6"
          animate={reduce ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        >
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap rounded-full border border-line px-6 py-3 font-display text-xl font-bold tracking-tight text-ink"
            >
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Other resources ---------------- */
function Resources() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHead zh="资源" en="More to explore" />
        <div className="mt-8 flex flex-col divide-y divide-line border-t border-line">
          {resources.map((r, i) => (
            <motion.a
              key={r.zhTitle}
              {...inView(i * 0.05)}
              href={r.href}
              target={r.external ? "_blank" : undefined}
              rel={r.external ? "noreferrer" : undefined}
              className="group flex items-center gap-5 py-5"
            >
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold tracking-tight" lang="zh">
                  {r.zhTitle}
                  <span className="ml-2 text-sm font-normal text-ink-soft">{r.enTitle}</span>
                </h3>
                <p className="mt-1 text-ink-soft" lang="zh">
                  {r.desc}
                </p>
              </div>
              <ArrowUpRight
                size={20}
                className="shrink-0 text-ink-soft transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vermilion"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Shared section header ---------------- */
function SectionHead({
  zh,
  en,
  action,
}: {
  zh: string;
  en: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <motion.div {...inView()} className="flex items-end justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-vermilion">{en}</p>
        <h2 className="mt-2 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-tight" lang="zh">
          {zh}
        </h2>
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-vermilion sm:inline-flex"
        >
          {action.label}
          <ArrowRight size={16} />
        </button>
      )}
    </motion.div>
  );
}
