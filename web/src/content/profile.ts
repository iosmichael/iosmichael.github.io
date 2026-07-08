// Chelsey Huang — site content.
// Preserved from the original Figma export scaffold. This is the single source
// of truth for copy and links; the UI reads from here. Placeholder values are
// marked TODO — replace with real assets/URLs as they land.

export type Link = { label: string; href: string };
export type Venture = {
  name: string;
  subtitle: string;
  blurb: string;
  highlights?: string[];
  bullets?: string[];
  ctas?: Link[];
};
export type Project = { name: string; desc: string; tags: string[]; href?: string };
export type GalleryItem = { src: string; caption: string };
export type VideoItem = { thumb: string; title: string; url: string };

export const profile = {
  nameEn: "Chelsey Huang",
  nameZh: "黄小茜",
  title: "AI × Crypto Builder · Founding Partner @ CSIL.AI · Pitch.MCN",
  bio: "创业者 / 投资人 / 内容创作者，专注 AI 与加密金融的交叉地带，打造能落地的智能产品与品牌。",
  location: "Palo Alto · NYC",
  email: "chenxi.huang1028@gmail.com",
  links: {
    website: "https://your-site.com", // TODO: real URL
    github: "https://github.com/yourname", // TODO: real URL
    linkedin: "https://www.linkedin.com/in/chenxi-huang-017107327/",
    wechatChannels: "#", // TODO: real 视频号 URL
    xiaohongshu: "#", // TODO: real 小红书 URL
    x: "#", // TODO: real X URL
  },
  heroImage: "/images/gallery/personal_pic.jpg",
} as const;

export const csil: Venture = {
  name: "CSIL.AI",
  subtitle: "Crypto Quant Fund",
  blurb:
    "CSIL.AI 是一家成立于 2023 年的 AI 驱动量化交易公司，由来自 JP Morgan、Google、字节跳动等全球顶尖金融与科技机构的量化对冲基金专家与算法工程师组成。团队自主研发交易智能体与多策略系统，覆盖费率套利、期权与永续对冲、趋势追踪、跨平台套利等领域，致力于以低回撤与高夏普实现稳健复利。依托可快速迭代的数据-研究-交易闭环平台，CSIL.AI 为机构与高净值客户提供透明、定制化的量化资产管理服务，打造全球领先的智能交易与风险控制体系。",
  highlights: ["稳健收益与低回撤", "AI 驱动的多策略组合", "全面风险管理体系"],
  ctas: [
    { label: "Deck", href: "#" }, // TODO
    { label: "联系合作", href: "#contact" },
  ],
};

export const csilStrategies = [
  "Cex–Dex 资费套利策略",
  "Pendle Portfolio 策略",
  "多因子 CTA 策略",
  "Long–Short 策略",
  "跨所监控 · 自动化风控 · 极端行情响应",
];

export const pitch: Venture & {
  incubationsMine: Project[];
  incubationsPitch: Project[];
  services: string[];
} = {
  name: "Pitch.MCN",
  subtitle: "内容 × 孵化联合体",
  blurb:
    "拓点 Pitch. 是国内首批创业工作室，也是一家致力于推动消费 & 科技产业的媒体型投资公司。我们专注于加速创业项目的产业化落地，聚集流量、产业、智库与资本的力量，减少创业者的试错成本，孵化出下 N 个产业黑马。",
  incubationsMine: [
    {
      name: "Zhang's Mouth 张的嘴",
      desc: "Healthy instant food reimagined through technology. Founded in Napa Valley.",
      tags: ["Consumer", "Health", "FoodTech"],
    },
    {
      name: "Cicada Finance",
      desc: "Tokenized yield assets for the on-chain economy.",
      tags: ["DeFi", "Asset Management", "Web3"],
    },
  ],
  incubationsPitch: [
    {
      name: "ByeCode",
      desc: "No-code platform for building beautiful websites instantly.",
      tags: ["SaaS", "No-Code", "Web"],
    },
    {
      name: "SuXiaoHe",
      desc: "Modern vegan restaurant chain for conscious, healthy living.",
      tags: ["Consumer", "Health", "Food"],
    },
    {
      name: "Jimu AI",
      desc: "AI tools that accelerate creativity and automate workflows.",
      tags: ["AI", "Productivity", "Tools"],
    },
    {
      name: "Little Yellow Cup Coffee",
      desc: "Specialty coffee brand blending taste, design, and culture.",
      tags: ["Consumer", "Lifestyle", "F&B"],
    },
  ],
  services: [
    "品牌定位与叙事设计",
    "Pitch.Show",
    "拓点学习室",
    "拓点流量矩阵",
    "Startup School",
    "拓点创业社区",
  ],
  ctas: [
    { label: "合作与投放", href: "#contact" },
    { label: "孵化申请", href: "#contact" },
  ],
};

// TODO: replace placeholder Unsplash images with real gallery photos in /public/images/gallery/
export const blogger: { title: string; blurb: string; gallery: GalleryItem[]; videos: VideoItem[] } = {
  title: "博主 · 黄小茜",
  blurb: "记录创业、投资与海外生活。",
  gallery: [
    { src: "/images/gallery/personal_pic.jpg", caption: "Event Hosting" },
  ],
  videos: [
    { thumb: "/images/gallery/personal_pic.jpg", title: "AI × Crypto 圆桌", url: "#" }, // TODO
    { thumb: "/images/gallery/personal_pic.jpg", title: "创业日常 Vlog", url: "#" }, // TODO
  ],
};

export const roseever: Venture = {
  name: "ROSÉEVER",
  subtitle: "Preserved Flower Studio",
  blurb:
    "ROSÉEVER, founded in Irvine USA. Modern floral design blending art, emotion, and everyday beauty — preserved flowers, car-trunk blooms, and indoor installations crafted to last.",
  bullets: [
    "鲜花 / 永生花伴手礼",
    "花花后备箱、室内花艺布置、无框画、玩偶花束、花墙",
    "团队分工与增长数据复盘",
  ],
};

export const education = {
  schools: [
    {
      name: "Your University", // TODO
      program: "B.S. / M.S. — Computer Science, Entrepreneurship",
      details: "研究方向：AI 应用、区块链产品、量化交易",
      years: "2018 – 2022",
    },
  ],
  interests: [
    "AI Agents · LLM 应用工程 · 量化交易 · 合规与安全",
    "区块链系统设计 · 数据工程 · HCI & Growth",
  ],
};

export const nav: Link[] = [
  { label: "About", href: "#about" },
  { label: "CSIL.AI", href: "#csil" },
  { label: "Pitch.MCN", href: "#pitch" },
  { label: "Blogger", href: "#blogger" },
  { label: "Roseever", href: "#roseever" },
  { label: "School", href: "#education" },
  { label: "Contact", href: "#contact" },
];
