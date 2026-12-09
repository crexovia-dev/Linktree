import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile, type LinkGroup } from "@/data/profile";

function LinkList({ group, className = "" }: { group: LinkGroup; className?: string }) {
  return (
    <ul className={`flex flex-col gap-3 ${className}`}>
      {links
        .filter((link) => link.group === group)
        .map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col px-6 py-14">
      <ProfileHeader profile={profile} />
      {/* 모바일: 한 줄로 쌓기 / sm 이상: 왼쪽 social, 오른쪽 content, 아래 contact 전체 폭 */}
      <nav
        aria-label="링크 목록"
        className="mx-auto mt-10 grid w-full max-w-xs gap-3 sm:max-w-2xl sm:grid-cols-2 sm:gap-x-12"
      >
        <LinkList group="social" />
        <LinkList group="content" />
        <LinkList group="contact" className="sm:col-span-2" />
      </nav>
    </main>
  );
}
