import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  /** 지금까지의 클릭 수 */
  count: number;
  onClick?: () => void;
};

const cardClassName =
  "flex w-full items-center gap-3 rounded-xl border-2 border-zinc-900 bg-white px-3 py-2 dark:border-zinc-200 dark:bg-zinc-900";

export default function LinkCard({ link, count, onClick }: Props) {
  // 클릭 수가 없는 카드는 양쪽 칸을 아이콘 폭으로 줄여 긴 문구가 한 줄에 들어가게 한다
  const sideClassName = link.url ? "w-12" : "w-7";
  const content = (
    <>
      {/* 왼쪽 아이콘 칸과 오른쪽 클릭 수 칸의 폭을 같게 해 제목을 가운데 정렬한다 */}
      <span className={`flex shrink-0 justify-start ${sideClassName}`}>
        <span
          aria-hidden="true"
          className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold ${link.badgeClassName}`}
        >
          {link.badge}
        </span>
      </span>
      <span className="min-w-0 flex-1 text-center text-sm font-semibold wrap-anywhere">
        {link.title}
      </span>
      <span className={`shrink-0 text-right text-xs tabular-nums text-zinc-500 dark:text-zinc-400 ${sideClassName}`}>
        {link.url && `${count.toLocaleString("ko-KR")}회`}
      </span>
    </>
  );

  // 링크가 없는 카드는 클릭할 수 없는 안내 카드로 보여준다
  if (!link.url) {
    return <div className={cardClassName}>{content}</div>;
  }

  // mailto: 같은 링크는 새 탭으로 열면 빈 탭만 남으므로 웹 주소만 새 탭으로 연다
  const isWeb = link.url.startsWith("http");
  return (
    <a
      href={link.url}
      onClick={onClick}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
      className={`${cardClassName} transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0`}
    >
      {content}
    </a>
  );
}
