import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  /** 지금까지의 클릭 수 */
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  // mailto: 같은 링크는 새 탭으로 열면 빈 탭만 남으므로 웹 주소만 새 탭으로 연다
  const isWeb = link.url.startsWith("http");
  return (
    <a
      href={link.url}
      onClick={onClick}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
      className="flex w-full items-center gap-3 rounded-xl border-2 border-zinc-900 bg-white px-3 py-2 transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-zinc-200 dark:bg-zinc-900"
    >
      {/* 왼쪽 아이콘 칸과 오른쪽 클릭 수 칸의 폭을 같게 해 제목을 가운데 정렬한다 */}
      <span className="flex w-12 shrink-0 justify-start">
        <span
          aria-hidden="true"
          className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold ${link.badgeClassName}`}
        >
          {link.badge}
        </span>
      </span>
      <span className="flex-1 text-center text-sm font-semibold">
        {link.title}
      </span>
      <span className="w-12 shrink-0 text-right text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
