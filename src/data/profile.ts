// 프로필과 링크 카드 데이터입니다. 내용을 바꿀 때는 이 파일만 수정하면 됩니다.

export type Profile = {
  /** 소개 첫 줄 (강조 문구) */
  tagline: string;
  bio: string;
  imageUrl: string;
};

/** 카드 배치 위치: social(왼쪽 열), content(오른쪽 열), contact(맨 아래 전체 폭) */
export type LinkGroup = "social" | "content" | "contact";

export type LinkItem = {
  id: string;
  group: LinkGroup;
  title: string;
  url: string;
  /** 카드 왼쪽 아이콘에 표시할 짧은 글자 */
  badge: string;
  /** 아이콘 배경색 (Tailwind 클래스) */
  badgeClassName: string;
};

export const profile: Profile = {
  tagline: "Create What's Next.",
  bio: [
    "AI와 창의적인 아이디어, 기술을 결합해 상상을 현실로 만들어 갑니다.",
    "AI 영상·숏폼 드라마·광고 제작부터 바이브코딩까지, 다양한 창작 활동과 제작 과정, 실전 노하우를 공유합니다.",
  ].join("\n"),
  imageUrl: "/profile.png",
};

export const links: LinkItem[] = [
  {
    id: "x",
    group: "social",
    title: "X",
    url: "https://x.com/crexovia",
    badge: "X",
    badgeClassName: "bg-black text-white",
  },
  {
    id: "instagram",
    group: "social",
    title: "Instagram",
    url: "https://www.instagram.com/crexovia/",
    badge: "IG",
    badgeClassName:
      "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white",
  },
  {
    id: "threads",
    group: "social",
    title: "Threads",
    url: "https://www.threads.com/@crexovia",
    badge: "@",
    badgeClassName: "bg-zinc-900 text-white",
  },
  {
    id: "facebook",
    group: "social",
    title: "Facebook",
    url: "https://www.facebook.com/crexovia",
    badge: "f",
    badgeClassName: "bg-blue-600 text-white",
  },
  {
    id: "tiktok",
    group: "social",
    title: "TikTok",
    url: "https://www.tiktok.com/@crexovia",
    badge: "TT",
    badgeClassName: "bg-zinc-950 text-cyan-300",
  },
  {
    id: "blog",
    group: "content",
    title: "Blog",
    url: "https://blog.naver.com/crexoviastudio",
    badge: "B",
    badgeClassName: "bg-emerald-500 text-white",
  },
  {
    id: "youtube",
    group: "content",
    title: "YouTube",
    url: "https://www.youtube.com/@crexovia",
    badge: "▶",
    badgeClassName: "bg-red-600 text-white",
  },
  {
    id: "github",
    group: "content",
    title: "Github",
    url: "https://github.com/crexovia-dev",
    badge: "GH",
    badgeClassName: "bg-zinc-800 text-white",
  },
  {
    id: "slack",
    group: "content",
    title: "Slack",
    url: "https://crexoviastudio.slack.com",
    badge: "#",
    badgeClassName: "bg-[#4A154B] text-white",
  },
  {
    id: "notion",
    group: "content",
    title: "Notion",
    url: "https://crexovia.notion.site",
    badge: "N",
    badgeClassName: "border border-zinc-900 bg-white text-black",
  },
  {
    id: "email",
    group: "contact",
    title: "Email",
    url: "mailto:crexovia@gmail.com",
    badge: "@",
    badgeClassName: "bg-sky-500 text-white",
  },
];
