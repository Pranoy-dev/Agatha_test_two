"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  PERSONALITY_QUIZ_QUESTIONS,
  getResultFromAnswers,
} from "@/components/profile/personality-quiz-data";
import {
  PERSONALITY_TYPES,
  type PersonalityTypeId,
} from "@/components/profile/personality-types";
import { ChevronLeft } from "lucide-react";

const TOTAL = PERSONALITY_QUIZ_QUESTIONS.length;

export function PersonalityQuizFlow({
  testTitle = "Quick personality",
  onBackToProfile,
  onComplete,
}: {
  testTitle?: string;
  onBackToProfile: () => void;
  onComplete?: (typeId: PersonalityTypeId) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(Array(TOTAL).fill(null));
  const [showResult, setShowResult] = useState(false);
  const [resultTypeId, setResultTypeId] = useState<PersonalityTypeId | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const isQuestion = step >= 0 && step < TOTAL;
  const currentQuestion = isQuestion ? PERSONALITY_QUIZ_QUESTIONS[step] : null;
  const currentAnswer = isQuestion ? answers[step] : null;

  useEffect(() => {
    if (showResult && headingRef.current) {
      headingRef.current.focus({ preventScroll: true });
    } else if (currentQuestion && headingRef.current) {
      headingRef.current.focus({ preventScroll: true });
    }
  }, [step, showResult, currentQuestion]);

  const handleSelect = (value: string) => {
    if (!isQuestion) return;
    const next = [...answers];
    next[step] = value;
    setAnswers(next);
  };

  const handleNext = () => {
    if (step < TOTAL - 1) {
      setStep(step + 1);
    } else {
      const filled = answers.filter(Boolean) as string[];
      if (filled.length === TOTAL) {
        const typeId = getResultFromAnswers(filled);
        setResultTypeId(typeId);
        onComplete?.(typeId);
        setShowResult(true);
      }
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      onBackToProfile();
    }
  };

  const canNext = isQuestion && currentAnswer != null;

  if (showResult && resultTypeId) {
    const typeInfo = PERSONALITY_TYPES[resultTypeId];
    return (
      <div className="flex flex-col gap-6">
        <h2
          ref={headingRef}
          className="text-xl font-semibold tracking-tight text-[#1C1917]"
          tabIndex={-1}
        >
          Your result
        </h2>
        <div className="rounded-xl border border-neutral-200/80 bg-neutral-50/50 px-4 py-4">
          <p className="text-[15px] font-medium text-[#1C1917]">
            {typeInfo.name} · {resultTypeId}
          </p>
          <p className="text-[13px] text-neutral-500">{typeInfo.group}</p>
        </div>
        <p className="text-[15px] leading-relaxed text-neutral-600">
          This quick quiz gives a rough indication. For a full profile, try the longer tests when they’re unlocked.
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
            Question {step + 1} of {TOTAL}
          </p>
        </div>
      </div>

      {currentQuestion && (
        <fieldset className="space-y-4">
          <legend className="text-[15px] font-medium text-[#1C1917] leading-snug">
            {currentQuestion.question}
          </legend>
          <div className="flex flex-col gap-2" role="radiogroup" aria-label={currentQuestion.question}>
            {currentQuestion.options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={currentAnswer === opt.value}
                className="rounded-xl border px-4 py-3 text-left text-[15px] transition-colors border-neutral-200/80 bg-white hover:bg-neutral-50/80 aria-checked:border-[#2D6A4F] aria-checked:bg-[#F0FDF4]/60 aria-checked:ring-1 aria-checked:ring-[#2D6A4F]/30"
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
          {step === TOTAL - 1 ? "Submit" : "Next"}
        </Button>
      </div>
    </div>
  );
}
