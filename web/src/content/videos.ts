// Video clips live in /public/videos. V* = talks/vlogs, F* = ROSÉEVER florals.
export type Clip = { id: string; src: string; kind: string; title: string; views: string };

export const videoClips: Clip[] = [
  { id: "V1", src: "/videos/V1.mp4", kind: "Talks", title: "AI × Crypto 圆桌", views: "383K" },
  { id: "V2", src: "/videos/V2.mp4", kind: "Vlog", title: "创业日常 Vlog", views: "340K" },
  { id: "V3", src: "/videos/V3.mp4", kind: "Talks", title: "量化交易解读", views: "308K" },
  { id: "V4", src: "/videos/V4.mp4", kind: "Vlog", title: "出海创业观察", views: "271K" },
  { id: "V5", src: "/videos/V5.mp4", kind: "Talks", title: "AI 产品实战", views: "255K" },
  { id: "V6", src: "/videos/V6.mp4", kind: "Talks", title: "投资人视角", views: "198K" },
  { id: "V7", src: "/videos/V7.mp4", kind: "Vlog", title: "个人品牌打造", views: "176K" },
  { id: "V8", src: "/videos/V8.mp4", kind: "Event", title: "黑客松现场", views: "164K" },
  { id: "V9", src: "/videos/V9.mp4", kind: "Talks", title: "对谈：AI 与未来", views: "142K" },
  { id: "F1", src: "/videos/F1.mp4", kind: "ROSÉEVER", title: "花艺现场 · 01", views: "128K" },
  { id: "F2", src: "/videos/F2.mp4", kind: "ROSÉEVER", title: "花艺现场 · 02", views: "119K" },
  { id: "F3", src: "/videos/F3.mp4", kind: "ROSÉEVER", title: "花艺现场 · 03", views: "104K" },
  { id: "F4", src: "/videos/F4.mp4", kind: "ROSÉEVER", title: "花艺现场 · 04", views: "97K" },
  { id: "F5", src: "/videos/F5.mp4", kind: "ROSÉEVER", title: "花艺现场 · 05", views: "88K" },
  { id: "F6", src: "/videos/F6.mp4", kind: "ROSÉEVER", title: "花艺现场 · 06", views: "76K" },
];
