"use client";

import { useState, useCallback, useEffect } from "react";
import { ProfilePageContent } from "@/components/profile/ProfilePageContent";
import { PersonalityQuizFlow } from "@/components/profile/PersonalityQuizFlow";
import type { PersonalityTypeId } from "@/components/profile/personality-types";

const QUIZ_TEST_ID = "personality-6q";

export function ProfileModal({
  open,
  onClose,
  standalone,
}: {
  open: boolean;
  onClose?: () => void;
  /** When true, content is rendered on a full page (no Dialog context). */
  standalone?: boolean;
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

  const handleQuizComplete = useCallback((_typeId: PersonalityTypeId) => {
    // Optional: persist type to profile context later
  }, []);

  const isQuizView = view === "quiz" && activeTestId === QUIZ_TEST_ID;

  return isQuizView ? (
    <PersonalityQuizFlow
      testTitle="Quick personality (6 questions)"
      onBackToProfile={handleBackToProfile}
      onComplete={handleQuizComplete}
    />
  ) : (
    <ProfilePageContent onStartTest={handleStartTest} />
  );
}

export { QUIZ_TEST_ID };
