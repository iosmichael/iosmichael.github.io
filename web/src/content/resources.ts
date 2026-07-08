import { profile } from "./profile";

export type Resource = {
  zhTitle: string;
  enTitle: string;
  desc: string;
  href: string;
  external?: boolean;
};

// "Other resources" surfaced on the home page. Replace hrefs as they go live.
export const resources: Resource[] = [
  {
    zhTitle: "CSIL.AI Deck",
    enTitle: "Fund deck",
    desc: "量化基金介绍与策略概览",
    href: "#/stories",
  },
  {
    zhTitle: "ROSÉEVER 电商",
    enTitle: "Flower studio shop",
    desc: "永生花与花艺定制",
    href: "#/stories",
  },
  {
    zhTitle: "创业观点",
    enTitle: "Essays on building",
    desc: "AI × 创业的长文与观点",
    href: "#/stories",
  },
  {
    zhTitle: "私域网络",
    enTitle: "Private network",
    desc: "课程、工具与订阅信（筹备中）",
    href: `mailto:${profile.email}`,
  },
];

// Partner companies & incubated projects for the marquee.
export const partners: string[] = [
  "CSIL.AI",
  "Pitch.MCN",
  "ROSÉEVER",
  "Zhang's Mouth",
  "Cicada Finance",
  "ByeCode",
  "SuXiaoHe",
  "Jimu AI",
  "Little Yellow Cup",
];
