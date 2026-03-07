export type PersonalityGroup = "Analyst" | "Diplomat" | "Sentinel" | "Explorer";

export type PersonalityTypeId =
  | "INTJ"
  | "INTP"
  | "ENTJ"
  | "ENTP"
  | "INFJ"
  | "INFP"
  | "ENFJ"
  | "ENFP"
  | "ISTJ"
  | "ISFJ"
  | "ESTJ"
  | "ESFJ"
  | "ISTP"
  | "ISFP"
  | "ESTP"
  | "ESFP";

export const PERSONALITY_TYPES: Record<
  PersonalityTypeId,
  { name: string; group: PersonalityGroup }
> = {
  INTJ: { name: "Architect", group: "Analyst" },
  INTP: { name: "Logician", group: "Analyst" },
  ENTJ: { name: "Commander", group: "Analyst" },
  ENTP: { name: "Debater", group: "Analyst" },
  INFJ: { name: "Advocate", group: "Diplomat" },
  INFP: { name: "Mediator", group: "Diplomat" },
  ENFJ: { name: "Protagonist", group: "Diplomat" },
  ENFP: { name: "Campaigner", group: "Diplomat" },
  ISTJ: { name: "Logistician", group: "Sentinel" },
  ISFJ: { name: "Defender", group: "Sentinel" },
  ESTJ: { name: "Executive", group: "Sentinel" },
  ESFJ: { name: "Consul", group: "Sentinel" },
  ISTP: { name: "Virtuoso", group: "Explorer" },
  ISFP: { name: "Adventurer", group: "Explorer" },
  ESTP: { name: "Entrepreneur", group: "Explorer" },
  ESFP: { name: "Entertainer", group: "Explorer" },
};
