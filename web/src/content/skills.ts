// Agent skills / packs presented as slash-commands (à la /grill-me).
// Each is its own section on the Agent Skills page; multi-function packs
// expand their `features`. Replace with real, shipped skills as they publish.
export type SkillFeature = { name: string; desc: string };
export type Skill = {
  slug: string;
  name: string;
  tagline: string; // short EN line
  summary: string; // 中文 narrative
  access: "public" | "private";
  gradient: string;
  features: SkillFeature[];
};

export const skills: Skill[] = [
  {
    slug: "/quant-desk",
    name: "Quant Desk",
    tagline: "A research-to-execution trading agent",
    summary:
      "把研究—回测—执行的闭环压进一个智能体：拉数据、跑策略、生成风控报告，再把信号推到执行层。为量化团队而生的操盘副驾。",
    access: "private",
    gradient: "linear-gradient(150deg,#EE4D2A,#C026D3 60%,#2563EB)",
    features: [
      { name: "数据管线", desc: "跨所行情、费率与链上数据的统一拉取与清洗。" },
      { name: "策略回测", desc: "一句话描述策略，自动生成参数网格与回测报告。" },
      { name: "风控引擎", desc: "实时敞口监控、极端行情预案与自动降杠杆。" },
      { name: "执行路由", desc: "把通过风控的信号推送到多所执行，附滑点复盘。" },
    ],
  },
  {
    slug: "/pitch-deck",
    name: "Pitch Deck",
    tagline: "One sentence to a fundable deck",
    summary:
      "从一句话到一份可路演的融资 Deck——叙事、结构、数据与视觉一次成型，并按不同投资人画像自动改写重点。",
    access: "public",
    gradient: "linear-gradient(150deg,#F59E0B,#EE4D2A 55%,#7C3AED)",
    features: [
      { name: "叙事骨架", desc: "自动生成问题—方案—市场—壁垒的故事线。" },
      { name: "视觉排版", desc: "套用品牌系统，输出可编辑的 Keynote / Figma。" },
      { name: "投资人改写", desc: "针对不同基金画像自动调整侧重与措辞。" },
    ],
  },
  {
    slug: "/grill-me",
    name: "Grill Me",
    tagline: "The relentless investor in your terminal",
    summary:
      "让智能体像最挑剔的投资人一样反复拷问你的想法，直到逻辑站得住。专治「自我感觉良好」的创业方案。",
    access: "public",
    gradient: "linear-gradient(150deg,#C026D3,#EE4D2A 60%,#F59E0B)",
    features: [
      { name: "红队提问", desc: "从市场、单位经济、竞争到执行力逐条逼问。" },
      { name: "弱点清单", desc: "输出你最该补的三件事，按杀伤力排序。" },
    ],
  },
  {
    slug: "/growth-loop",
    name: "Growth Loop",
    tagline: "Content → audience → private network",
    summary:
      "内容 → 流量 → 私域的增长回路：自动排期、发布、复盘与迭代，把公开影响力沉淀成可运营的私域资产。",
    access: "private",
    gradient: "linear-gradient(150deg,#2563EB,#7C3AED 50%,#EE4D2A)",
    features: [
      { name: "选题引擎", desc: "结合热点与个人叙事，生成一周内容排期。" },
      { name: "多平台分发", desc: "一稿多改，适配各平台的语气与格式。" },
      { name: "私域沉淀", desc: "把流量引导进订阅与社群，并追踪转化。" },
    ],
  },
];
