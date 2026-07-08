// Events (hackathons + co-creation sessions). Seed data — replace as confirmed.
export type EventItem = {
  id: string;
  title: string;
  zhTitle: string;
  place: string;
  date: string; // display string, not parsed
  blurb: string;
  status: "past" | "upcoming";
  gradient: string;
  href?: string;
  lumaSlug?: string; // path in luma.com/<slug>; used as the card's iframe background
  tk?: string;
};

export const events: EventItem[] = [
  {
    id: "ai-builders",
    title: "AI Builders Hackathon",
    zhTitle: "AI 创造者黑客松",
    place: "San Francisco, CA",
    date: "2026.08",
    blurb: "48 小时，从想法到可演示的 AI 产品——聚集湾区最锋利的建设者。",
    status: "upcoming",
    gradient: "linear-gradient(135deg,#EE4D2A,#C026D3 55%,#2563EB)",
    href: "#/hackathons",
    lumaSlug: "ai-agents-are-moving-beyond-chat-interfa",
    tk: "hABx3U",
  },
  {
    id: "agents-crypto",
    title: "Agents × Crypto Jam",
    zhTitle: "智能体 × 加密创想局",
    place: "San Francisco, CA",
    date: "2026.05",
    blurb: "围绕交易智能体与链上自动化的主题共创与圆桌。",
    status: "past",
    gradient: "linear-gradient(135deg,#F59E0B,#EE4D2A 50%,#7C3AED)",
    href: "#/hackathons",
    lumaSlug: "krrq1vw9",
  },
];
