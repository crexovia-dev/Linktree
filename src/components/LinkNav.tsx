"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import { links, type LinkGroup } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkNav() {
  // 데이터를 받기 전에는 모든 카드가 0회로 보인다
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져온다
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<Counts>) : null))
      .then((data) => {
        if (!data) return;
        // 응답 전에 이미 누른 클릭(낙관적 +1)이 있으면 지워지지 않도록 큰 값을 남긴다
        setCounts((prev) => {
          const next: Counts = { ...data };
          for (const [id, n] of Object.entries(prev)) {
            next[id] = Math.max(next[id] ?? 0, n);
          }
          return next;
        });
      })
      .catch(() => {
        // 불러오기 실패나 취소 시에는 0회 표시를 그대로 둔다
      });
    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    // 화면에는 바로 +1 해서 보여준다
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    // sendBeacon은 페이지를 떠나는 중에도 요청이 끝까지 전송된다
    const body = JSON.stringify({ id });
    const sent =
      typeof navigator.sendBeacon === "function" &&
      navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
    if (!sent) {
      fetch("/api/clicks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
  }

  function LinkList({ group, className = "" }: { group: LinkGroup; className?: string }) {
    return (
      <ul className={`flex flex-col gap-3 ${className}`}>
        {links
          .filter((link) => link.group === group)
          .map((link) => (
            <li key={link.id}>
              <LinkCard
                link={link}
                count={counts[link.id] ?? 0}
                onClick={() => handleClick(link.id)}
              />
            </li>
          ))}
      </ul>
    );
  }

  return (
    // 모바일: 한 줄로 쌓기 / sm 이상: 왼쪽 social, 오른쪽 content, 아래 contact 전체 폭
    <nav
      aria-label="링크 목록"
      className="mx-auto mt-10 grid w-full max-w-xs gap-3 sm:max-w-2xl sm:grid-cols-2 sm:gap-x-12"
    >
      {LinkList({ group: "social" })}
      {LinkList({ group: "content" })}
      {LinkList({ group: "contact", className: "sm:col-span-2" })}
    </nav>
  );
}
