import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col px-6 py-14">
      <ProfileHeader profile={profile} />
      {/* 링크 카드 영역은 기존 폭(max-w-md)을 유지 */}
      <nav aria-label="링크 목록" className="mx-auto mt-10 w-full max-w-md">
        <ul className="flex flex-col gap-3">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
