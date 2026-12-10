import LinkNav from "@/components/LinkNav";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col px-6 py-14">
      <ProfileHeader profile={profile} />
      <LinkNav />
    </main>
  );
}
