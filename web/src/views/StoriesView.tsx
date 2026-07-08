import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { stories, type Story } from "../content/stories";
import { profile } from "../content/profile";

const EASE = [0.16, 1, 0.3, 1] as const;

export function StoriesView() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start start", "end end"],
  });
  const fill = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  const scrollToStory = (id: string) => {
    document
      .getElementById(`story-${id}`)
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div>
      {/* Intro */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-8 md:pt-28">
        <p className="text-sm font-medium text-vermilion">故事 · The Works</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.5rem,7vw,5.25rem)] font-bold leading-[1.03] tracking-[-0.02em]">
          <span lang="zh">一个创业操盘手</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink-soft" lang="zh">
          从量化基金到内容孵化，从花艺品牌到公开创作——这些不是按时间排列的履历，而是{" "}
          {profile.nameZh} 正在同时展开的几段工作。向下滚动，逐一走进。
        </p>
        <div className="mt-10 flex items-center gap-2 text-sm text-ink-soft">
          <motion.span
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={18} />
          </motion.span>
          Scroll to begin
        </div>
      </section>

      {/* Timeline */}
      <div
        ref={timelineRef}
        className="mx-auto max-w-6xl px-6 pb-24 lg:grid lg:grid-cols-[228px_1fr] lg:gap-10"
      >
        {/* Sticky rail (desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 py-4">
            <div className="relative flex flex-col gap-9 pl-7">
              {/* track + progress fill */}
              <div className="absolute left-[5px] top-2 bottom-2 w-px bg-line" />
              <motion.div
                style={{ scaleY: fill }}
                className="absolute left-[5px] top-2 bottom-2 w-px origin-top bg-vermilion"
              />
              {stories.map((s) => (
                <RailItem key={s.id} story={s} onClick={() => scrollToStory(s.id)} />
              ))}
            </div>
          </div>
        </aside>

        {/* Story panels */}
        <div>
          {stories.map((s, i) => (
            <StoryPanel key={s.id} story={s} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* --- Rail item: highlights when its panel is the active one in view --- */
function RailItem({ story, onClick }: { story: Story; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      initial="idle"
      whileInView="active"
      viewport={{ margin: "-45% 0px -45% 0px" }}
      className="group relative flex items-center gap-3 text-left"
    >
      <motion.span
        variants={{
          idle: { scale: 1, backgroundColor: "rgb(250 250 249)", borderColor: "rgb(226 224 221)" },
          active: { scale: 1.15, backgroundColor: "rgb(238 77 42)", borderColor: "rgb(238 77 42)" },
        }}
        transition={{ duration: 0.3, ease: EASE }}
        className="absolute -left-[26px] h-3 w-3 rounded-full border-2"
      />
      <span className="flex flex-col leading-tight">
        <span className="font-mono text-xs text-ink-soft">{story.chapter}</span>
        <motion.span
          variants={{ idle: { color: "rgb(85 82 76)" }, active: { color: "rgb(25 24 23)" } }}
          transition={{ duration: 0.3 }}
          className="font-display text-base font-bold"
        >
          {story.name}
        </motion.span>
      </span>
    </motion.button>
  );
}

/* --- One story: full-height panel with a spectrum-field visual + narrative --- */
function StoryPanel({ story, index }: { story: Story; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const flip = index % 2 === 1;

  // Gentle parallax on the visual as the panel scrolls through the viewport.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);

  const reveal = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      id={`story-${story.id}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.08 }}
      className="flex min-h-[86vh] scroll-mt-24 items-center border-t border-line py-16 first:border-t-0"
    >
      <div className="grid w-full items-center gap-10 md:grid-cols-2">
        {/* Visual */}
        <motion.div
          variants={reveal}
          transition={{ duration: 0.7, ease: EASE }}
          className={flip ? "md:order-2" : ""}
        >
          <div
            className="relative aspect-[4/5] overflow-hidden rounded-lg sm:aspect-[5/4] md:aspect-[4/5]"
            style={{ background: story.gradient }}
          >
            <motion.span
              style={{ y }}
              className="pointer-events-none absolute -right-2 top-2 select-none font-display text-[9rem] font-bold leading-none text-white/25 md:text-[12rem]"
            >
              {story.chapter}
            </motion.span>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-6">
              <span className="font-display text-2xl font-bold text-white">
                {story.name}
              </span>
              {story.zhName && (
                <span className="ml-2 text-white/80" lang="zh">
                  {story.zhName}
                </span>
              )}
            </div>
          </div>
        </motion.div>

        {/* Narrative */}
        <div className={flip ? "md:order-1" : ""}>
          <motion.p
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex items-center gap-3 text-sm font-medium text-vermilion"
          >
            <span className="font-mono">{story.chapter}</span>
            <span className="h-px w-8 bg-vermilion/40" />
            {story.kicker}
          </motion.p>

          <motion.h2
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-3 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.015em]"
          >
            {story.name}
          </motion.h2>

          <motion.p
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-1 text-lg text-ink-soft"
            lang="zh"
          >
            {story.zhKicker}
          </motion.p>

          <motion.p
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-5 max-w-xl text-ink-soft"
            lang="zh"
          >
            {story.blurb}
          </motion.p>

          <motion.ul
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-6 space-y-2.5"
          >
            {story.points.map((p) => (
              <li key={p} className="flex items-start gap-3" lang="zh">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-vermilion" />
                <span className="text-ink">{p}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {story.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft"
              >
                {t}
              </span>
            ))}
          </motion.div>

          {story.cta && (
            <motion.a
              variants={reveal}
              transition={{ duration: 0.6, ease: EASE }}
              href={story.cta.href}
              className="mt-7 inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-vermilion"
              lang="zh"
            >
              {story.cta.label}
              <ArrowUpRight size={18} />
            </motion.a>
          )}
        </div>
      </div>
    </motion.section>
  );
}
