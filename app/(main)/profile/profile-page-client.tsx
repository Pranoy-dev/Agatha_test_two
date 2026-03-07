"use client";

import { useRouter } from "next/navigation";
import { ProfileModal } from "@/components/profile/ProfileModal";
import type { SupabaseProfileProps } from "@/components/profile/ProfilePageContent";

export function ProfilePageClient({
  supabaseProfile,
}: {
  supabaseProfile: SupabaseProfileProps | null;
}) {
  const router = useRouter();
  return (
    <ProfileModal
      open
      onClose={() => router.push("/homepage")}
      standalone
      supabaseProfile={supabaseProfile}
    />
  );
}
