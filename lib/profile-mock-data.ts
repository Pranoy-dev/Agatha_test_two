import type { PersonalityTypeId } from "@/components/profile/personality-types";

export const PROFILE_HERO = {
  name: "Victor Roos",
  meta: [
    { icon: "🏢", text: "Business Manager · Gothenburg" },
    { icon: "👥", text: "40+ direct reports" },
    { icon: "📅", text: "Using Agatha since Jan 2026" },
  ],
  typeId: "ENFJ" as PersonalityTypeId,
  typeLabel: "Commanding · Driver",
};

export type TestStatus = "done" | "pending" | "locked";

export const PERSONALITY_TESTS_LIST = [
  { id: "mbti", name: "MBTI", result: "ENFJ · The Protagonist", status: "done" as TestStatus, iconBg: "bg-[#EDE9FE]", icon: "🧠", canStart: false },
  { id: "disc", name: "DISC Profile", result: "High D · Commanding style", status: "done" as TestStatus, iconBg: "bg-[#FEF3C7]", icon: "⚡", canStart: false },
  { id: "clifton", name: "CliftonStrengths", result: "Strategic · Achiever · Relator", status: "done" as TestStatus, iconBg: "bg-[#D8F3DC]", icon: "🌱", canStart: false },
  { id: "enneagram", name: "Enneagram", result: "Type 3 · The Achiever", status: "done" as TestStatus, iconBg: "bg-[#DBEAFE]", icon: "🔢", canStart: false },
  { id: "personality-6q", name: "Quick personality (6 questions)", result: "A short quiz to get a rough personality type.", status: "done" as TestStatus, iconBg: "bg-[#F0EDE8]", icon: "◉", canStart: true },
  { id: "deep-dive", name: "Deep dive", result: "Detailed assessment for a fuller picture.", status: "locked" as TestStatus, iconBg: "bg-[#F0EDE8]", icon: "🔍", canStart: false },
  { id: "team-style", name: "Team style", result: "See how you work best in a team.", status: "locked" as TestStatus, iconBg: "bg-[#F0EDE8]", icon: "🔍", canStart: false },
  { id: "leadership", name: "Leadership Style", result: "Not completed yet", status: "pending" as TestStatus, iconBg: "bg-[#F0EDE8]", icon: "🔍", canStart: false },
];

export const MEMORIES_PERSONALITY_SUMMARY =
  "Victor leads with high drive and results focus, but often prioritises operational clarity over emotional attunement. He communicates well in structured settings yet can miss quieter signals from his team.";

export const MEMORIES_TRAITS = [
  { label: "Results focus", value: 88, color: "#2D6A4F" },
  { label: "People empathy", value: 54, color: "#92660A" },
  { label: "Communication", value: 76, color: "#2D6A4F" },
  { label: "Conflict handling", value: 41, color: "#9A3412" },
  { label: "Strategic thinking", value: 82, color: "#2D6A4F" },
];

export const MEMORIES_STRENGTHS = [
  { icon: "🎯", title: "Clear communicator", desc: "Gives direct, structured updates. Team knows where they stand on tasks and delivery." },
  { icon: "⚡", title: "Decisive under pressure", desc: "Makes fast calls when deadlines are close. Rarely freezes on operational decisions." },
  { icon: "🔭", title: "Strategic vision", desc: "Connects team goals to company direction well. Employees understand the bigger picture." },
  { icon: "🤝", title: "Builds loyalty", desc: "Long-tenured team members cite trust in Victor as a reason they stay." },
];

export const MEMORIES_WEAKNESSES = [
  { title: "Delays hard conversations", desc: "When calendar is full, difficult 1:1s get rescheduled. Observed 3 times in the past 6 weeks with Marcus." },
  { title: "Loses touch when busy", desc: "Two team members go 10+ days without a mention during high-pressure weeks. Quieter employees feel invisible." },
  { title: "Forgets follow-ups", desc: "Open commitments accumulate. Average time to close a commitment is 11 days — above healthy range." },
  { title: "Underweights emotional signals", desc: "Focuses on delivery metrics but misses tone shifts and motivation dips in the team." },
];

export type ImprovementTag = "In progress" | "Suggested" | "New";

export const MEMORIES_IMPROVEMENTS = [
  { num: 1, title: "Schedule hard conversations before they drift", desc: "Block 15 mins on Mondays specifically for difficult follow-ups. Don't let them compete with functional meetings.", tag: "In progress" as ImprovementTag },
  { num: 2, title: "Name one quiet team member each week", desc: "Deliberately include Petra or Johan in your check-in each Monday — even if nothing is urgent with them.", tag: "Suggested" as ImprovementTag },
  { num: 3, title: "Close commitments within 5 days", desc: "Current average is 11 days. Set a personal target of 5. Agatha will flag anything older than that.", tag: "Suggested" as ImprovementTag },
  { num: 4, title: "Ask about feelings, not just status", desc: "In 1:1s, try one question about how the person is feeling before moving to tasks. Builds trust over time.", tag: "New" as ImprovementTag },
];

export const MEMORY_TIMELINE_ITEMS = [
  { date: "This week · Mar 2026", text: "Victor rescheduled a follow-up with Marcus for the third time. Pattern flagged: hard conversations are being avoided during high-calendar weeks.", highlight: true },
  { date: "Feb 2026", text: "Victor's check-in frequency increased to 5x per week. Team pulse improved from 2 red to 1 red. Consistency correlates with team visibility score.", highlight: false },
  { date: "Jan 2026", text: "Onboarding complete. MBTI and DISC profiles loaded. First team added: 5 members. Victor identified communication and follow-up as personal development goals.", highlight: false },
  { date: "Pattern detected · ongoing", text: "Victor engages most with Anna and least with Johan and Petra. Quieter employees are consistently underrepresented in morning check-ins.", highlight: true },
];
