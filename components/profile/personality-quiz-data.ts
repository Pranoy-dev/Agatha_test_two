import type { PersonalityTypeId } from "@/components/profile/personality-types";

// --- Quick quiz (role-first, branching) ---

export type QuickQuizRole = "manager" | "employee";

export const ROLE_QUESTION = {
  id: "role",
  question: "Are you a manager or an employee?",
  options: [
    { value: "manager", label: "Manager — I lead or manage people or projects" },
    { value: "employee", label: "Employee — I contribute as an individual" },
  ],
} as const;

export const MANAGER_QUESTIONS = [
  {
    id: "manager-motivation",
    question: "What motivates you most in your role?",
    options: [
      { value: "team-growth", label: "Seeing my team grow and develop" },
      { value: "results", label: "Hitting targets and delivering outcomes" },
      { value: "culture", label: "Building trust and a positive culture" },
    ],
  },
  {
    id: "manager-work",
    question: "Where do you spend most of your energy?",
    options: [
      { value: "strategy", label: "Strategy, direction, and priorities" },
      { value: "people", label: "People: 1:1s, feedback, and development" },
      { value: "execution", label: "Execution: unblocking and getting things done" },
    ],
  },
  {
    id: "manager-scenario-conflict",
    question: "When two direct reports disagree on approach, you tend to:",
    options: [
      { value: "facilitate", label: "Facilitate a conversation and let them find common ground" },
      { value: "decide", label: "Make the call yourself so the team can move on" },
      { value: "escalate", label: "Bring in a neutral third party or more data" },
    ],
  },
  {
    id: "manager-scenario-underperform",
    question: "When someone on your team underperforms, you usually:",
    options: [
      { value: "coach-first", label: "Coach first: understand causes, then set expectations" },
      { value: "expectations-first", label: "Clarify expectations and deadlines, then check in" },
      { value: "support-remove", label: "Offer support or adjust role if it's not a fit" },
    ],
  },
  {
    id: "manager-scenario-priority",
    question: "When priorities change at the last minute, you:",
    options: [
      { value: "realign", label: "Realign the team quickly and communicate the new focus" },
      { value: "protect", label: "Push back if it disrupts commitments already made" },
      { value: "adapt", label: "Adapt and help the team reprioritise without stress" },
    ],
  },
] as const;

export const EMPLOYEE_QUESTIONS = [
  {
    id: "employee-motivation",
    question: "What motivates you most at work?",
    options: [
      { value: "mastery", label: "Getting really good at what I do" },
      { value: "impact", label: "Seeing my work make a difference" },
      { value: "balance", label: "Stable pace and work–life balance" },
    ],
  },
  {
    id: "employee-work",
    question: "What kind of work do you do most in the organisation?",
    options: [
      { value: "creative", label: "Creative or problem-solving work" },
      { value: "operational", label: "Operational or process-driven work" },
      { value: "collaborative", label: "Collaborative, cross-team work" },
    ],
  },
  {
    id: "employee-scenario-expectations",
    question: "When expectations from your manager are unclear, you:",
    options: [
      { value: "ask", label: "Ask for clarification before starting" },
      { value: "propose", label: "Propose a plan and check if it matches" },
      { value: "start-small", label: "Start with a small deliverable and iterate" },
    ],
  },
  {
    id: "employee-scenario-change",
    question: "When your manager changes priorities at the last minute, you:",
    options: [
      { value: "adapt-quick", label: "Adapt quickly and reprioritise" },
      { value: "push-back", label: "Push back if it affects existing commitments" },
      { value: "align", label: "Align with the new direction and flag any risks" },
    ],
  },
  {
    id: "employee-scenario-disagree",
    question: "When you disagree with your manager's approach, you tend to:",
    options: [
      { value: "share-view", label: "Share your view and data, then support the decision" },
      { value: "ask-why", label: "Ask why and offer an alternative if you have one" },
      { value: "go-along", label: "Go along and focus on execution" },
    ],
  },
] as const;

export type QuickQuizResult = {
  role: QuickQuizRole;
  motivationLabel: string;
  workStyleLabel: string;
  summary: string;
  personalityTypeId?: PersonalityTypeId;
};

/** Maps role + branch answers to a result for the quick quiz. */
export function getResultFromQuickQuiz(
  role: QuickQuizRole,
  answers: string[]
): QuickQuizResult {
  const motivationAnswer = answers[0];
  const workAnswer = answers[1];

  const motivationLabels: Record<string, string> = {
    "team-growth": "Team growth",
    results: "Results & delivery",
    culture: "Culture & trust",
    mastery: "Mastery",
    impact: "Impact",
    balance: "Balance & stability",
  };
  const workLabels: Record<string, string> = {
    strategy: "Strategy & direction",
    people: "People & development",
    execution: "Execution & unblocking",
    creative: "Creative & problem-solving",
    operational: "Operational & process",
    collaborative: "Collaborative & cross-team",
  };

  const motivationLabel = motivationLabels[motivationAnswer] ?? "—";
  const workStyleLabel = workLabels[workAnswer] ?? "—";

  let summary: string;
  if (role === "manager") {
    summary =
      "You lead with a focus on " +
      motivationLabel.toLowerCase() +
      ", and you spend most of your energy on " +
      workStyleLabel.toLowerCase() +
      ". Your scenario answers suggest how you handle conflict, underperformance, and changing priorities — use this as a starting point to reflect on your style.";
  } else {
    summary =
      "You're motivated by " +
      motivationLabel.toLowerCase() +
      " and your work is mostly " +
      workStyleLabel.toLowerCase() +
      ". Your answers show how you deal with unclear expectations, last-minute changes, and disagreement — helpful for aligning with your manager and team.";
  }

  return {
    role,
    motivationLabel,
    workStyleLabel,
    summary,
    personalityTypeId: "ENFJ",
  };
}

// --- Legacy MBTI-style quiz (kept for reference) ---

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
