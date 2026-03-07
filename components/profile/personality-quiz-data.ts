import type { PersonalityTypeId } from "@/components/profile/personality-types";

export const PERSONALITY_QUIZ_QUESTIONS = [
  {
    id: "energy",
    question: "After a busy week, you prefer to:",
    options: [
      { value: "recharge", label: "Spend time alone or with one or two people" },
      { value: "social", label: "Go out and be around people" },
    ],
  },
  {
    id: "info",
    question: "When making decisions, you tend to rely more on:",
    options: [
      { value: "facts", label: "Concrete facts and past experience" },
      { value: "patterns", label: "Patterns, ideas, and possibilities" },
    ],
  },
  {
    id: "decide",
    question: "In disagreements, you usually prioritize:",
    options: [
      { value: "logic", label: "Logic and fairness" },
      { value: "harmony", label: "Feelings and keeping the peace" },
    ],
  },
  {
    id: "structure",
    question: "Your approach to plans and deadlines is:",
    options: [
      { value: "planned", label: "Structured and decided in advance" },
      { value: "flexible", label: "Flexible and open to change" },
    ],
  },
  {
    id: "focus",
    question: "You feel most energized when:",
    options: [
      { value: "depth", label: "Going deep on one thing" },
      { value: "breadth", label: "Switching between different topics" },
    ],
  },
  {
    id: "feedback",
    question: "When receiving criticism, you typically:",
    options: [
      { value: "reflect", label: "Reflect first, then respond" },
      { value: "respond", label: "Respond or explain quickly" },
    ],
  },
] as const;

/** Simple mapping: for v1 we return a default type. Later can map answer combos to types. */
export function getResultFromAnswers(answers: string[]): PersonalityTypeId {
  if (answers.length !== 6) return "INFJ";
  const [energy, info, decide, structure] = answers;
  const e = energy === "social" ? "E" : "I";
  const s = info === "facts" ? "S" : "N";
  const t = decide === "logic" ? "T" : "F";
  const j = structure === "planned" ? "J" : "P";
  const typeId = `${e}${s}${t}${j}` as PersonalityTypeId;
  const valid: PersonalityTypeId[] = [
    "INTJ", "INTP", "ENTJ", "ENTP", "INFJ", "INFP", "ENFJ", "ENFP",
    "ISTJ", "ISFJ", "ESTJ", "ESFJ", "ISTP", "ISFP", "ESTP", "ESFP",
  ];
  return valid.includes(typeId) ? typeId : "INFJ";
}
