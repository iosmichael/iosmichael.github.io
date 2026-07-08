import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CalendarDays, Sparkles, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { profile } from "../content/profile";
import { hackathonPartners, type Partner } from "../content/partners";

const EASE = [0.16, 1, 0.3, 1] as const;

// Luma "simple" embed native size, scaled into a medium landscape thumbnail.
const THUMB_W = 340;
const THUMB_H = 200;
const NATIVE_W = 500;
const NATIVE_H = 540;
const SCALE = THUMB_W / NATIVE_W;

type LumaEvent = {
  slug: string;
  title: string;
  desc: string;
  date?: string; // "M/D"
  place?: string;
  tk?: string;
};

// Real Luma events (slug = path in luma.com/<slug>). Titles/descriptions are
// editable placeholders — swap for the exact Luma copy anytime.
const UPCOMING: LumaEvent[] = [
  {
    date: "7/8",
    slug: "finchip-y4w3",
    title: "FinChip Demo Night",
    desc: "一场聚焦 Fintech × AI 的 demo 之夜，创始人现场展示与深度连接。",
  },
  {
    date: "7/11",
    slug: "ai-agents-are-moving-beyond-chat-interfa",
    tk: "hABx3U",
    title: "AI Agents Are Moving Beyond Chat Interfaces",
    desc: "智能体正在走出对话框——建设者们分享 agentic 产品真正跑通的形态与实践。",
  },
  {
    date: "7/13",
    slug: "9zhqvqc7",
    title: "Builders & Founders Meetup",
    desc: "面向 AI 建设者、创始人与投资人的线下聚会，轻松连接、认真交流。",
  },
];

const PAST: LumaEvent[] = [
  {
    date: "7/1",
    slug: "krrq1vw9",
    title: "AI × Crypto Roundtable",
    desc: "围绕交易智能体与链上自动化的闭门圆桌讨论。",
  },
  {
    date: "7/3",
    slug: "nyixzul3",
    title: "Founders Roundtable",
    desc: "关于用 AI 构建与规模化的小范围深度对谈。",
  },
];

const embedSrc = (e: LumaEvent) =>
  `https://lu.ma/embed/event/${e.slug}/simple${e.tk ? `?tk=${e.tk}` : ""}`;
const lumaLink = (e: LumaEvent) => `https://luma.com/${e.slug}${e.tk ? `?tk=${e.tk}` : ""}`;

const parseMD = (s?: string) => {
  if (!s) return null;
  const [m, d] = s.split("/").map(Number);
  return { month: m, day: d };
};

export function HackathonsView() {
  const allMarks = [
    ...UPCOMING.map((e) => ({ md: parseMD(e.date), type: "upcoming" as const })),
    ...PAST.map((e) => ({ md: parseMD(e.date), type: "past" as const })),
  ]
    .filter((m) => m.md)
    .map((m) => ({ month: m.md!.month, day: m.md!.day, type: m.type }));

  return (
    <div>
      {/* First section: intro + calendar */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="text-sm font-medium text-vermilion">Hackathons</p>
            <h1
              className="mt-4 font-display text-[clamp(2.5rem,7vw,5.25rem)] font-bold leading-[1.03] tracking-[-0.02em]"
              lang="zh"
            >
              黑客松
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-ink-soft" lang="zh">
              {profile.nameZh}{" "}
              主办与参与的黑客松、共创与线下活动——把最锋利的建设者聚在一起，在限定时间里逼出真正能落地的东西。
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex items-center gap-1.5 rounded-md bg-vermilion px-6 py-3.5 font-bold text-on-accent shadow-[var(--shadow-accent-glow)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-vermilion-deep"
            >
              一起办一场 · Host with me
              <ArrowUpRight size={18} />
            </a>
          </div>
          <aside>
            <EventCalendar marks={allMarks} />
          </aside>
        </div>
      </section>

      {/* Past sponsors */}
      <PartnersMarquee />

      {/* Upcoming */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHead en="Upcoming" zh="即将举行" />
          <div className="mt-8 flex flex-col gap-5">
            {UPCOMING.map((e, i) => (
              <EventCard key={e.slug} event={e} index={i} upcoming />
            ))}
          </div>
        </div>
      </section>

      {/* Past */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHead en="Past" zh="已举办" />
          <div className="mt-8 flex flex-col gap-5">
            {PAST.map((e, i) => (
              <EventCard key={e.slug} event={e} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* --- Scrolling partners / sponsors row --- */
function PartnersMarquee() {
  const reduce = useReducedMotion();
  const row = [...hackathonPartners, ...hackathonPartners]; // doubled for a seamless loop
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 pt-16">
        <SectionHead en="Past Sponsors" zh="合作方" />
      </div>
      <div className="relative overflow-hidden py-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" />
        <motion.div
          className="flex w-max items-center gap-12 px-6"
          animate={reduce ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {row.map((p, i) => (
            <PartnerChip key={`${p.name}-${i}`} partner={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function PartnerChip({ partner }: { partner: Partner }) {
  const chip = (
    <div className="flex items-center gap-3 whitespace-nowrap text-ink-soft grayscale transition-all duration-200 hover:text-ink hover:grayscale-0">
      {partner.logo ? (
        <img src={partner.logo} alt="" className="h-7 w-7 object-contain" />
      ) : (
        <span className="flex h-8 w-8 items-center justify-center rounded-md border border-line font-display text-sm font-bold">
          {partner.name.charAt(0)}
        </span>
      )}
      <span className="font-display text-2xl font-bold tracking-tight">{partner.name}</span>
    </div>
  );
  return partner.href ? (
    <a href={partner.href} target="_blank" rel="noreferrer">
      {chip}
    </a>
  ) : (
    chip
  );
}

function SectionHead({ en, zh }: { en: string; zh: string }) {
  return (
    <div>
      <p className="text-sm font-medium text-vermilion">{en}</p>
      <h2 className="mt-2 font-display text-2xl font-bold tracking-tight" lang="zh">
        {zh}
      </h2>
    </div>
  );
}

/* --- Interactive month calendar marking events (prev/next navigation) --- */
function EventCalendar({
  marks,
}: {
  marks: { month: number; day: number; type: "past" | "upcoming" }[];
}) {
  const now = new Date();
  const today = now.getDate();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // Offset in months from the current month.
  const [offset, setOffset] = useState(0);
  const viewDate = new Date(currentYear, currentMonth + offset, 1);
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth(); // 0-indexed
  const isCurrentMonth = offset === 0;

  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Marks use 1-indexed month; match the displayed month.
  const markMap = new Map<number, "past" | "upcoming">();
  marks.filter((m) => m.month === month + 1).forEach((m) => markMap.set(m.day, m.type));

  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
  const monthName = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ][month];

  return (
    <div className="rounded-lg border border-line p-5 lg:sticky lg:top-24">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg font-bold tracking-tight">
            {monthName} {year}
          </h3>
          <span className="text-sm text-ink-soft" lang="zh">
            {year}年{month + 1}月
          </span>
        </div>
        <div className="flex items-center gap-1">
          {!isCurrentMonth && (
            <button
              onClick={() => setOffset(0)}
              className="mr-1 rounded-md px-2 py-1 text-xs font-medium text-ink-soft transition-colors hover:bg-surface hover:text-ink"
              lang="zh"
            >
              今天
            </button>
          )}
          <button
            onClick={() => setOffset((o) => o - 1)}
            aria-label="Previous month"
            className="flex h-8 w-8 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-surface hover:text-ink"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => setOffset((o) => o + 1)}
            aria-label="Next month"
            className="flex h-8 w-8 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-surface hover:text-ink"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center">
        {weekdays.map((w) => (
          <div key={w} className="pb-2 text-xs font-medium text-ink-soft" lang="zh">
            {w}
          </div>
        ))}
        {cells.map((d, i) => {
          if (d === null) return <div key={`e${i}`} className="h-11" />;
          const mark = markMap.get(d);
          const isToday = isCurrentMonth && d === today;
          return (
            <div key={d} className="flex h-11 flex-col items-center justify-center">
              {mark === "past" ? (
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-vermilion text-sm font-bold text-on-accent">
                  {d}
                </span>
              ) : mark === "upcoming" ? (
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-ink ring-2 ring-inset ring-vermilion">
                  {d}
                </span>
              ) : (
                <span
                  className={`flex h-8 w-8 items-center justify-center text-sm ${
                    isToday
                      ? "font-bold text-ink underline decoration-ink-soft/40 underline-offset-4"
                      : "text-ink-soft"
                  }`}
                >
                  {d}
                </span>
              )}
              <span className="flex h-2.5 items-center justify-center">
                {mark === "upcoming" && <Sparkles size={9} className="text-vermilion" />}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-4 border-t border-line pt-3 text-xs text-ink-soft">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-vermilion" />
          <span lang="zh">已举办</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full ring-2 ring-inset ring-vermilion" />
          <span lang="zh">即将举行</span>
        </span>
      </div>
    </div>
  );
}

/* --- Horizontal event card: date on top, thumbnail + info, Luma link bottom-right --- */
function EventCard({
  event,
  index,
  upcoming,
}: {
  event: LumaEvent;
  index: number;
  upcoming?: boolean;
}) {
  return (
    <motion.a
      href={lumaLink(event)}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06, ease: EASE }}
      className="group flex flex-col gap-4 rounded-lg border border-line p-4 transition-shadow duration-200 hover:shadow-[var(--shadow-lift)]"
    >
      <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-ink-soft">
        <span className="flex items-center gap-1.5">
          <CalendarDays size={14} className="text-vermilion" />
          {event.date ? <span className="font-mono">{event.date}</span> : null}
          <span>{upcoming ? "即将举行" : "已举办"}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin size={14} className="text-vermilion" />
          {event.place ?? "San Francisco, CA"}
        </span>
      </span>

      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <div
          className="relative w-full shrink-0 overflow-hidden rounded-md border border-line bg-surface sm:w-auto"
          style={{ width: THUMB_W, height: THUMB_H, maxWidth: "100%" }}
        >
          <iframe
            src={embedSrc(event)}
            title={event.title}
            loading="lazy"
            scrolling="no"
            tabIndex={-1}
            aria-hidden
            style={{
              width: NATIVE_W,
              height: NATIVE_H,
              border: 0,
              transform: `scale(${SCALE})`,
              transformOrigin: "top left",
              pointerEvents: "none",
            }}
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="font-display text-xl font-bold leading-snug tracking-tight">
            {event.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-ink-soft" lang="zh">
            {event.desc}
          </p>
          <span className="mt-auto flex items-center justify-end gap-1 pt-4 text-sm font-semibold text-ink transition-colors group-hover:text-vermilion">
            在 Luma 查看
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </motion.a>
  );
}
