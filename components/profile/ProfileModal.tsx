"use client";

import { useState, useCallback, useEffect } from "react";
import { ProfilePageContent, type SupabaseProfileProps } from "@/components/profile/ProfilePageContent";
import { PersonalityQuizFlow } from "@/components/profile/PersonalityQuizFlow";
import type { QuickQuizResult } from "@/components/profile/personality-quiz-data";

const QUIZ_TEST_ID = "personality-6q";

export function ProfileModal({
  open,
  onClose,
  standalone,
  supabaseProfile,
}: {
  open: boolean;
  onClose?: () => void;
  /** When true, content is rendered on a full page (no Dialog context). */
  standalone?: boolean;
  /** Profile from Supabase (display name, avatar) when signed in. */
  supabaseProfile?: SupabaseProfileProps | null;
}) {
  const [view, setView] = useState<"profile" | "quiz">("profile");
  const [activeTestId, setActiveTestId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setView("profile");
      setActiveTestId(null);
    }
  }, [open]);

  const handleStartTest = useCallback((id: string) => {
    setActiveTestId(id);
    setView("quiz");
  }, []);

  const handleBackToProfile = useCallback(() => {
    setView("profile");
    setActiveTestId(null);
  }, []);

  const handleQuizComplete = useCallback((_result: QuickQuizResult) => {
    // Optional: persist result (e.g. result.personalityTypeId, result.role) to profile context later
  }, []);

  const isQuizView = view === "quiz" && activeTestId === QUIZ_TEST_ID;

  return isQuizView ? (
    <PersonalityQuizFlow
      testTitle="Quick personality"
      onBackToProfile={handleBackToProfile}
      onComplete={handleQuizComplete}
    />
  ) : (
    <ProfilePageContent onStartTest={handleStartTest} supabaseProfile={supabaseProfile} />
  );
}

export { QUIZ_TEST_ID };
