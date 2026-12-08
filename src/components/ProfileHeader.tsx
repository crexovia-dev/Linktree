import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={168}
        height={168}
        priority
        className="h-42 w-42 rounded-full border-2 border-zinc-200 object-cover dark:border-zinc-700"
      />
      <h1 className="mt-6 text-3xl font-bold">{profile.name}</h1>
      <p className="mt-4 text-xl text-[#FF0000]">
        {profile.bio}
      </p>
    </header>
  );
}
