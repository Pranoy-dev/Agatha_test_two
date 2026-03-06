export type MockMeeting = {
  id: string;
  title: string;
  time: string;
  participants: string;
  summary: string;
};

export const mockMeetings: MockMeeting[] = [
  {
    id: "weekly-sync-product",
    title: "Weekly sync with Product",
    time: "Today · 3:00–3:30pm",
    participants: "You, Alex, Priya",
    summary: "Review roadmap status, blockers, and next sprint priorities.",
  },
  {
    id: "q2-planning-review",
    title: "Q2 planning review",
    time: "Tomorrow · 10:00–11:00am",
    participants: "You, Leadership team",
    summary: "Align on Q2 targets, key initiatives, and resourcing trade-offs.",
  },
  {
    id: "one-on-one-manager",
    title: "1:1 with manager",
    time: "Friday · 2:00–2:30pm",
    participants: "You, Jordan",
    summary: "Discuss goals, feedback, and career growth topics.",
  },
];

