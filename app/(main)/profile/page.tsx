import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getProfileByClerkId } from "@/lib/supabase/profile";
import { ProfilePageClient } from "./profile-page-client";

export default async function ProfilePage() {
  const { userId } = await auth();
  const profile = userId ? await getProfileByClerkId(userId) : null;
  const supabaseProfile = profile
    ? { displayName: profile.display_name, avatarUrl: profile.avatar_url }
    : null;

  return (
    <div className="min-h-dvh w-full bg-[#F5F2ED]">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <ProfilePageClient supabaseProfile={supabaseProfile} />
      </main>
    </div>
  );
}
