// 보여주기용 더미 데이터입니다. 실제 내용은 나중에 이 파일만 수정하면 됩니다.

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  /** 카드 왼쪽 아이콘에 표시할 짧은 글자 */
  badge: string;
  /** 아이콘 배경색 (Tailwind 클래스) */
  badgeClassName: string;
};

export const profile: Profile = {
  name: "윤재식",
  bio: "World's best AI Creator, Vibe Coder",
  imageUrl: "/profile.png",
};

export const links: LinkItem[] = [
  {
    id: "x",
    title: "X",
    url: "https://x.com",
    badge: "X",
    badgeClassName: "bg-black text-white",
  },
  {
    id: "instagram",
    title: "인스타그램",
    url: "https://www.instagram.com",
    badge: "IG",
    badgeClassName:
      "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white",
  },
  {
    id: "threads",
    title: "쓰레드",
    url: "https://www.threads.net",
    badge: "@",
    badgeClassName: "bg-zinc-900 text-white",
  },
  {
    id: "facebook",
    title: "페이스북",
    url: "https://www.facebook.com",
    badge: "f",
    badgeClassName: "bg-blue-600 text-white",
  },
  {
    id: "tiktok",
    title: "틱톡",
    url: "https://www.tiktok.com",
    badge: "TT",
    badgeClassName: "bg-zinc-950 text-cyan-300",
  },
  {
    id: "blog",
    title: "블로그",
    url: "https://example.com",
    badge: "B",
    badgeClassName: "bg-emerald-500 text-white",
  },
];
