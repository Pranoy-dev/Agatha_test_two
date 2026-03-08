export type BlockType = {
  id: string
  title: string
  description: string
  category?: "growth" | "utility"
}

export const BLOCK_TYPES: BlockType[] = [
  {
    id: "personal-development",
    title: "Personal development",
    description:
      "Focus on understanding people, not just tasks. One meaningful conversation with a team member today.",
    category: "growth",
  },
  {
    id: "skill-development",
    title: "Skill development",
    description: "Industry and skill insights (e.g. AI copilots, learning).",
    category: "growth",
  },
  {
    id: "one-on-one-update",
    title: "1-1 update",
    description:
      "1-1 is coming — let's discuss to make expectations clear.",
    category: "utility",
  },
  {
    id: "team-birthday",
    title: "Team birthday",
    description: "It's Inga's birthday. Don't forget to wish her!",
    category: "utility",
  },
  {
    id: "anonymous-feedback",
    title: "Give anonymous feedback to team",
    description: "Send anonymous feedback to your manager.",
    category: "utility",
  },
  {
    id: "email-summary",
    title: "Email summary",
    description: "Daily email summary.",
    category: "utility",
  },
]
