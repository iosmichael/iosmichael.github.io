// Stories = the different works, presented as a non-chronological timeline.
// Chapter numbers (01, 02, …) are a deliberate ordered sequence for the scroll
// narrative — not dates. Add new works by appending to this array.

export type Story = {
  id: string;
  chapter: string; // "01" — timeline marker, not a date
  name: string;
  zhName?: string;
  kicker: string; // short EN role line
  zhKicker: string; // short 中文 role line
  blurb: string; // 中文 lead narrative
  blurbEn?: string; // optional EN gloss
  points: string[]; // highlights / offerings
  tags: string[];
  gradient: string; // spectrum field for this story's visual (imagery, not a palette token)
  cta?: { label: string; href: string };
};

export const stories: Story[] = [
  {
    id: "csil",
    chapter: "01",
    name: "CSIL.AI",
    kicker: "Crypto Quant Fund",
    zhKicker: "AI 驱动量化基金",
    blurb:
      "成立于 2023 年的 AI 驱动量化交易公司，团队来自 JP Morgan、Google、字节跳动等顶尖金融与科技机构。自主研发交易智能体与多策略系统，覆盖费率套利、期权与永续对冲、趋势追踪、跨平台套利，以低回撤与高夏普实现稳健复利。",
    blurbEn:
      "An AI-native quant fund building trading agents and multi-strategy systems for institutional and high-net-worth capital.",
    points: [
      "Cex–Dex 资费套利策略",
      "多因子 CTA · Long–Short",
      "跨所监控 · 自动化风控",
    ],
    tags: ["Quant", "AI Agents", "Risk"],
    gradient: "linear-gradient(135deg, #EE4D2A 0%, #C026D3 48%, #2563EB 100%)",
    cta: { label: "了解 CSIL.AI", href: "#/stories" },
  },
  {
    id: "pitch",
    chapter: "02",
    name: "Pitch.MCN",
    zhName: "拓点",
    kicker: "Content × Incubation",
    zhKicker: "内容 × 孵化联合体",
    blurb:
      "国内首批创业工作室，也是推动消费 & 科技产业的媒体型投资公司。聚集流量、产业、智库与资本的力量，加速创业项目的产业化落地，减少创业者的试错成本，孵化出下一个产业黑马。",
    blurbEn:
      "A media-native venture studio compounding audience, industry, and capital to incubate the next breakout.",
    points: [
      "品牌定位与叙事设计",
      "拓点流量矩阵 · Pitch.Show",
      "Startup School · 创业社区",
    ],
    tags: ["Media", "Incubation", "Brand"],
    gradient: "linear-gradient(135deg, #F59E0B 0%, #EE4D2A 42%, #7C3AED 100%)",
    cta: { label: "合作与孵化", href: "#/stories" },
  },
  {
    id: "roseever",
    chapter: "03",
    name: "ROSÉEVER",
    kicker: "Preserved Flower Studio",
    zhKicker: "永生花艺工作室",
    blurb:
      "始于美国 Irvine 的现代花艺品牌，将艺术、情绪与日常之美融合。永生花、后备箱花艺、室内花艺装置——为长久而生的美。",
    blurbEn:
      "A modern floral studio blending art, emotion, and everyday beauty — crafted to last.",
    points: [
      "鲜花 / 永生花伴手礼",
      "后备箱花艺 · 室内布置 · 花墙",
      "团队分工与增长复盘",
    ],
    tags: ["Design", "Retail", "Lifestyle"],
    gradient: "linear-gradient(135deg, #FB7185 0%, #EE4D2A 50%, #F59E0B 100%)",
    cta: { label: "查看作品", href: "#/stories" },
  },
  {
    id: "creator",
    chapter: "04",
    name: "Creator",
    zhName: "内容创作",
    kicker: "Building in Public",
    zhKicker: "记录创业与出海",
    blurb:
      "以博主身份记录创业、投资与海外生活，在 AI × 创业的最前沿分享观点、发起挑战，把影响力沉淀为一个持续生长的私域网络。",
    blurbEn:
      "Documenting the frontier of building with AI — opinions, challenges, and a compounding private network.",
    points: [
      "AI × 创业 观点与长文",
      "圆桌主持 · 活动策划",
      "私域课程与订阅信（筹备中）",
    ],
    tags: ["Writing", "Events", "Community"],
    gradient: "linear-gradient(135deg, #2563EB 0%, #7C3AED 45%, #EE4D2A 100%)",
    cta: { label: "阅读观点", href: "#/stories" },
  },
];
