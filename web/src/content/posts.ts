import { profile } from "./profile";

export type Post = {
  id: string;
  author: string;
  avatar: string;
  time: string;
  text: string;
  likes: string;
  comments: string;
};

// Social posts (building-in-public + announcements). Seed data — replace with real posts.
export const posts: Post[] = [
  {
    id: "p1",
    author: profile.nameZh,
    avatar: profile.heroImage,
    time: "2 天前",
    text: "刚在 Palo Alto 结束一场 AI Builders 黑客松，48 小时看到太多惊艳的 demo。真正的护城河从来不是模型，而是你把问题想清楚的能力。",
    likes: "3.6K",
    comments: "157",
  },
  {
    id: "p2",
    author: profile.nameZh,
    avatar: profile.heroImage,
    time: "1 周前",
    text: "很多人问我 AI 时代还要不要学基础。要，而且比任何时候都重要——AI 让平庸的产出更快，也让优秀的判断更值钱。",
    likes: "4.5K",
    comments: "292",
  },
  {
    id: "p3",
    author: profile.nameZh,
    avatar: profile.heroImage,
    time: "2 周前",
    text: "CSIL.AI 这个月又跑赢了基准。稳健复利不性感，但它让你活到下一个周期。低回撤，才是长期主义者的浪漫。",
    likes: "2.1K",
    comments: "88",
  },
  {
    id: "p4",
    author: profile.nameZh,
    avatar: profile.heroImage,
    time: "3 周前",
    text: "新的 Agent Skill /grill-me 已经在私域开放测试——让 AI 像最狠的投资人一样反复拷问你的想法，直到逻辑站得住。想内测的朋友留言。",
    likes: "5.2K",
    comments: "210",
  },
];
