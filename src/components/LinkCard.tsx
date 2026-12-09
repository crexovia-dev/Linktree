import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  // mailto: 같은 링크는 새 탭으로 열면 빈 탭만 남으므로 웹 주소만 새 탭으로 연다
  const isWeb = link.url.startsWith("http");
  return (
    <a
      href={link.url}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
      className="flex w-full items-center gap-3 rounded-xl border-2 border-zinc-900 bg-white px-3 py-2 transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-zinc-200 dark:bg-zinc-900"
    >
      <span
        aria-hidden="true"
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${link.badgeClassName}`}
      >
        {link.badge}
      </span>
      <span className="flex-1 text-center text-sm font-semibold">
        {link.title}
      </span>
      {/* 아이콘과 대칭을 맞춰 제목을 가운데 정렬하기 위한 빈 공간 */}
      <span aria-hidden="true" className="h-7 w-7 shrink-0" />
    </a>
  );
}
