import { motion } from "motion/react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { profile } from "../content/profile";
import { events } from "../content/events";

const EASE = [0.16, 1, 0.3, 1] as const;

export function HackathonsView() {
  return (
    <div>
      <PageHeader
        zhTitle="黑客松"
        enTitle="Hackathons"
        intro={
          <span lang="zh">
            {profile.nameZh} 主办的黑客松与共创活动——把最锋利的建设者聚在一起，在限定时间里逼出真正能落地的东西。
          </span>
        }
      >
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex items-center gap-1.5 rounded-md bg-vermilion px-6 py-3.5 font-bold text-on-accent shadow-[var(--shadow-accent-glow)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-vermilion-deep"
        >
          一起办一场 · Host with me
          <ArrowUpRight size={18} />
        </a>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-col divide-y divide-line border-t border-line">
          {events.map((e) => (
            <motion.article
              key={e.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="group grid items-center gap-6 py-8 md:grid-cols-[200px_1fr_auto]"
            >
              <div
                className="relative aspect-video overflow-hidden rounded-lg"
                style={{ background: e.gradient }}
              >
                <span className="absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                  {e.status === "upcoming" ? "即将举行" : "已举办"}
                </span>
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  {e.title}
                </h2>
                <p className="mt-1 text-ink-soft" lang="zh">
                  {e.zhTitle}
                </p>
                <p className="mt-3 max-w-xl text-ink-soft" lang="zh">
                  {e.blurb}
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                <CalendarDays size={16} className="text-vermilion" />
                {e.date} · {e.place}
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-10 text-sm text-ink-soft">
          更多活动正在筹备中 · More on the calendar soon.
        </p>
      </section>
    </div>
  );
}
