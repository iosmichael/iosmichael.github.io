import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Lock, Globe } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { skills, type Skill } from "../content/skills";
import { profile } from "../content/profile";

const EASE = [0.16, 1, 0.3, 1] as const;

export function AgentSkillsView() {
  return (
    <div>
      <PageHeader
        zhTitle="Agent Skills"
        enTitle="Agent Skills"
        intro={
          <span lang="zh">
            我在构建的 AI 智能体技能——把创业、投资与内容里反复出现的工作，沉淀成可复用的 Agent 包。公开分享方法，私域交付工具。
          </span>
        }
      />

      <div>
        {skills.map((s, i) => (
          <SkillSection key={s.slug} skill={s} index={i} />
        ))}
      </div>

      {/* Closing CTA */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="max-w-2xl font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.08] tracking-tight">
            <span lang="zh">想要更早拿到这些技能?</span>
          </h2>
          <p className="mt-4 max-w-xl text-ink-soft" lang="zh">
            公开分享方法论，完整工具优先在私域网络交付。留个联系方式，第一时间通知你。
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-7 inline-flex items-center gap-1.5 rounded-md bg-vermilion px-6 py-3.5 font-bold text-on-accent shadow-[var(--shadow-accent-glow)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-vermilion-deep"
          >
            <span lang="zh">加入私域网络</span> · Join the network
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}

function SkillSection({ skill, index }: { skill: Skill; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const flip = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30]);

  const reveal = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ staggerChildren: 0.07 }}
      className="border-t border-line"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24 lg:gap-16">
        {/* Visual — gradient pack tile */}
        <motion.div
          variants={reveal}
          transition={{ duration: 0.7, ease: EASE }}
          className={flip ? "md:order-2" : ""}
        >
          <div
            className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-lg p-6"
            style={{ background: skill.gradient }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm text-white/85">{skill.slug}</span>
              <span className="flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                {skill.access === "private" ? (
                  <>
                    <Lock size={12} /> Private
                  </>
                ) : (
                  <>
                    <Globe size={12} /> Public
                  </>
                )}
              </span>
            </div>
            <motion.span
              style={{ y }}
              className="font-display text-4xl font-black leading-none text-white md:text-5xl"
            >
              {skill.name}
            </motion.span>
          </div>
        </motion.div>

        {/* Narrative + features */}
        <div className={flip ? "md:order-1" : ""}>
          <motion.p
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex items-center gap-3 font-mono text-sm text-vermilion"
          >
            {skill.slug}
          </motion.p>

          <motion.h2
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-2 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.015em]"
          >
            {skill.name}
          </motion.h2>

          <motion.p
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-1.5 text-lg text-ink-soft"
          >
            {skill.tagline}
          </motion.p>

          <motion.p
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-5 max-w-xl text-ink-soft"
            lang="zh"
          >
            {skill.summary}
          </motion.p>

          {/* Features — the sub-functions of the pack */}
          <motion.ul
            variants={reveal}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2"
          >
            {skill.features.map((f, fi) => (
              <li key={f.name}>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs text-vermilion">
                    {String(fi + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-base font-bold tracking-tight" lang="zh">
                    {f.name}
                  </h3>
                </div>
                <p className="mt-1 pl-7 text-sm text-ink-soft" lang="zh">
                  {f.desc}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </motion.section>
  );
}
