import { useRef } from "react";
import { motion } from "motion/react";
import {
  Play,
  MoreVertical,
  ThumbsUp,
  ThumbsDown,
  Share2,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { videoClips, type Clip } from "../content/videos";
import { posts, type Post } from "../content/posts";
import { profile } from "../content/profile";

const EASE = [0.16, 1, 0.3, 1] as const;

export function VideosView() {
  return (
    <div>
      <PageHeader
        zhTitle="视频"
        enTitle="Videos"
        intro={
          <span lang="zh">
            圆桌、演讲、创业日常与花艺现场——影像里的正在进行时。悬停任意一帧即可播放。
          </span>
        }
      />

      {/* 视频作品 */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <SectionHeader
          title="视频作品"
          zh
          actionLabel="更多视频"
          actionHref={profile.links.wechatChannels}
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {videoClips.slice(0, 4).map((clip, i) => (
            <VideoCard key={clip.id} clip={clip} index={i} />
          ))}
        </div>
      </section>

      {/* Posts */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeader title="Posts" actionLabel="更多动态" actionHref={profile.links.x} />
          <div className="grid gap-5 md:grid-cols-2">
            {posts.slice(0, 4).map((p, i) => (
              <PostCard key={p.id} post={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* --- Section header: title left, "more" link top-right --- */
function SectionHeader({
  title,
  zh,
  actionLabel,
  actionHref,
}: {
  title: string;
  zh?: boolean;
  actionLabel: string;
  actionHref: string;
}) {
  const external = actionHref.startsWith("http");
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="font-display text-2xl font-bold tracking-tight" lang={zh ? "zh" : undefined}>
        {title}
      </h2>
      <a
        href={actionHref}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-vermilion"
      >
        <span lang="zh">{actionLabel}</span>
        <ArrowUpRight size={16} />
      </a>
    </div>
  );
}

/* --- Video work tile: tall video, then title + views + more --- */
function VideoCard({ clip, index }: { clip: Clip; index: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const play = () => void ref.current?.play().catch(() => {});
  const stop = () => {
    const v = ref.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.05, ease: EASE }}
    >
      <div
        className="group relative aspect-[9/16] overflow-hidden rounded-xl bg-surface"
        onMouseEnter={play}
        onMouseLeave={stop}
      >
        <video
          ref={ref}
          src={clip.src}
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/15 opacity-0 transition-opacity group-hover:opacity-100">
          <Play size={30} className="text-white drop-shadow" fill="white" />
        </span>
      </div>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="line-clamp-2 font-display font-bold leading-snug tracking-tight" lang="zh">
            {clip.title}
          </h3>
          <p className="mt-1 text-sm text-ink-soft">{clip.views} views</p>
        </div>
        <button
          aria-label="More"
          className="shrink-0 rounded-full p-1 text-ink-soft transition-colors hover:bg-surface hover:text-ink"
        >
          <MoreVertical size={18} />
        </button>
      </div>
    </motion.div>
  );
}

/* --- Social post card (X / community style) --- */
function PostCard({ post, index }: { post: Post; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.06, ease: EASE }}
      className="rounded-lg border border-line p-6"
    >
      <header className="flex items-center gap-3">
        <img src={post.avatar} alt="" className="h-10 w-10 rounded-full bg-surface object-cover" />
        <div className="flex items-baseline gap-2">
          <span className="font-display font-bold tracking-tight" lang="zh">
            {post.author}
          </span>
          <span className="text-sm text-ink-soft">· {post.time}</span>
        </div>
      </header>

      <p className="mt-4 text-ink" lang="zh">
        {post.text}
      </p>

      <footer className="mt-5 flex items-center gap-6 text-sm text-ink-soft">
        <button className="flex items-center gap-1.5 transition-colors hover:text-vermilion">
          <ThumbsUp size={16} />
          {post.likes}
        </button>
        <button className="transition-colors hover:text-ink" aria-label="Dislike">
          <ThumbsDown size={16} />
        </button>
        <button className="ml-auto transition-colors hover:text-ink" aria-label="Share">
          <Share2 size={16} />
        </button>
        <button className="flex items-center gap-1.5 transition-colors hover:text-ink">
          <MessageSquare size={16} />
          {post.comments}
        </button>
      </footer>
    </motion.article>
  );
}
