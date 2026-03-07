"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ROLE_QUESTION,
  MANAGER_QUESTIONS,
  EMPLOYEE_QUESTIONS,
  getResultFromQuickQuiz,
  type QuickQuizRole,
  type QuickQuizResult,
} from "@/components/profile/personality-quiz-data";
import {
  PERSONALITY_TYPES,
  type PersonalityTypeId,
} from "@/components/profile/personality-types";
import { ChevronLeft } from "lucide-react";

type QuizQuestion = {
  id: string;
  question: string;
  options: readonly { value: string; label: string }[];
};

function getBranchQuestions(role: QuickQuizRole): readonly QuizQuestion[] {
  return role === "manager" ? MANAGER_QUESTIONS : EMPLOYEE_QUESTIONS;
}

export function PersonalityQuizFlow({
  testTitle = "Quick personality",
  onBackToProfile,
  onComplete,
}: {
  testTitle?: string;
  onBackToProfile: () => void;
  onComplete?: (result: QuickQuizResult) => void;
}) {
  const [role, setRole] = useState<QuickQuizRole | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState<QuickQuizResult | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const branchQuestions = role ? getBranchQuestions(role) : [];
  const totalSteps =
    1 +
    (role
      ? branchQuestions.length
      : Math.max(MANAGER_QUESTIONS.length, EMPLOYEE_QUESTIONS.length));
  const isRoleStep = step === 0;
  const currentQuestion: QuizQuestion | null = isRoleStep
    ? ROLE_QUESTION
    : branchQuestions[step - 1] ?? null;
  const currentAnswer = answers[step] ?? null;

  useEffect(() => {
    if (showResult && headingRef.current) {
      headingRef.current.focus({ preventScroll: true });
    } else if (currentQuestion && headingRef.current) {
      headingRef.current.focus({ preventScroll: true });
    }
  }, [step, showResult, currentQuestion]);

  const handleSelect = (value: string) => {
    const next = [...answers];
    while (next.length <= step) next.push(null);
    next[step] = value;
    setAnswers(next);
  };

  const handleNext = () => {
    if (isRoleStep && currentAnswer) {
      const chosenRole = currentAnswer as QuickQuizRole;
      setRole(chosenRole);
      const branch = getBranchQuestions(chosenRole);
      setAnswers([currentAnswer, ...Array(branch.length).fill(null)]);
      setStep(1);
      return;
    }
    if (step < totalSteps - 1) {
      setStep(step + 1);
      return;
    }
    const filled = answers.filter(Boolean) as string[];
    const roleAnswer = filled[0] as QuickQuizRole;
    const branchAnswers = filled.slice(1);
    const branch = getBranchQuestions(roleAnswer);
    if (branchAnswers.length >= branch.length) {
      const quizResult = getResultFromQuickQuiz(roleAnswer, branchAnswers);
      setResult(quizResult);
      onComplete?.(quizResult);
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      onBackToProfile();
    }
  };

  const canNext = currentQuestion != null && currentAnswer != null;

  if (showResult && result) {
    const roleLabel = result.role === "manager" ? "Manager" : "Employee";
    const typeInfo = result.personalityTypeId
      ? PERSONALITY_TYPES[result.personalityTypeId as PersonalityTypeId]
      : null;

    return (
      <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <h2
          ref={headingRef}
          className="text-xl font-semibold tracking-tight text-[#1C1917]"
          tabIndex={-1}
        >
          Your result
        </h2>
        <div className="rounded-xl border border-black/[0.08] bg-[#FDFCFA] px-4 py-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="rounded-full border-0 bg-[#D8F3DC] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#2D6A4F] hover:bg-[#D8F3DC]">
              {roleLabel}
            </Badge>
            <Badge variant="secondary" className="rounded-full border border-black/[0.08] bg-[#F0EDE8] text-[11px] font-medium text-[#1C1917] hover:bg-[#F0EDE8]">
              {result.motivationLabel}
            </Badge>
            <Badge variant="secondary" className="rounded-full border border-black/[0.08] bg-[#F0EDE8] text-[11px] font-medium text-[#1C1917] hover:bg-[#F0EDE8]">
              {result.workStyleLabel}
            </Badge>
          </div>
          <p className="text-[15px] leading-relaxed text-[#1C1917]">
            {result.summary}
          </p>
          {typeInfo && result.personalityTypeId && (
            <p className="text-[13px] text-[#78716C]">
              {result.personalityTypeId} · {typeInfo.name}
            </p>
          )}
        </div>
        <p className="text-[15px] leading-relaxed text-[#78716C]">
          This quick quiz gives a rough indication. For a full profile, try the longer tests when they're unlocked.
        </p>
        <div className="flex gap-2 pt-2">
          <Button
            variant="secondary"
            className="rounded-lg bg-[#F0EDE8] text-[#1C1917] hover:bg-black/8"
            onClick={onBackToProfile}
          >
            Back to profile
          </Button>
        </div>
      </div>
    );
  }

  const progressPercent = totalSteps > 0 ? ((step + 1) / totalSteps) * 100 : 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 rounded-full text-neutral-500 hover:text-[#1C1917]"
          onClick={handleBack}
          aria-label={step === 0 ? "Back to profile" : "Previous question"}
        >
          <ChevronLeft className="size-5" />
        </Button>
        <div className="min-w-0 flex-1">
          <h2
            ref={headingRef}
            className="text-xl font-semibold tracking-tight text-[#1C1917] truncate"
            tabIndex={-1}
          >
            {testTitle}
          </h2>
          <p className="text-[13px] text-neutral-500">
            Question {step + 1} of {totalSteps}
          </p>
        </div>
      </div>

      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0EDE8]"
        aria-hidden
      >
        <div
          className="h-full rounded-full bg-[#2D6A4F] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {currentQuestion && (
        <fieldset
          className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-200"
          key={currentQuestion.id}
        >
          <legend className="text-[15px] font-medium text-[#1C1917] leading-snug">
            {currentQuestion.question}
          </legend>
          <div
            className="flex flex-col gap-2"
            role="radiogroup"
            aria-label={currentQuestion.question}
          >
            {currentQuestion.options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={currentAnswer === opt.value}
                className="rounded-xl border border-black/[0.08] px-4 py-3 text-left text-[15px] transition-colors bg-[#FDFCFA] hover:bg-[#F0EDE8]/80 aria-checked:border-[#2D6A4F] aria-checked:bg-[#F0FDF4]/60 aria-checked:ring-1 aria-checked:ring-[#2D6A4F]/30"
                onClick={() => handleSelect(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex gap-2 pt-2">
        <Button
          variant="secondary"
          className="rounded-lg bg-[#F0EDE8] text-[#1C1917] hover:bg-black/8"
          onClick={handleBack}
        >
          {step === 0 ? "Back to profile" : "Back"}
        </Button>
        <Button
          className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
          onClick={handleNext}
          disabled={!canNext}
        >
          {step === totalSteps - 1 ? "Submit" : "Next"}
        </Button>
      </div>
    </div>
  );
}
