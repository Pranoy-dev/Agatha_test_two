"use client";

import { useRouter } from "next/navigation";
import { ProfileModal } from "@/components/profile/ProfileModal";

export default function ProfilePage() {
  const router = useRouter();

  return (
    <div className="min-h-dvh w-full bg-[#F5F2ED]">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <ProfileModal open onClose={() => router.push("/homepage")} standalone />
      </main>
    </div>
  );
}
