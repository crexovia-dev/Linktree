import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt="프로필 사진"
        width={168}
        height={168}
        priority
        className="h-42 w-42 rounded-full border-2 border-zinc-200 object-cover dark:border-zinc-700"
      />
      <p className="mt-6 text-2xl text-[#FF0000]">{profile.tagline}</p>
      <p className="mt-2 whitespace-pre-line text-lg lg:whitespace-pre text-black dark:text-white">
        {profile.bio}
      </p>
    </header>
  );
}
