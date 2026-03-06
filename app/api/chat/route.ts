import { openai } from "@ai-sdk/openai";
import { frontendTools } from "@assistant-ui/react-ai-sdk";
import {
  streamText,
  convertToModelMessages,
  tool,
  jsonSchema,
  type UIMessage,
  JSONSchema7,
} from "ai";

const MOCK_MEETINGS = [
  { id: "1-1-marcus", title: "1:1 with Marcus Karlsson", time: "09:00", participants: "You, Marcus", summary: "Check-in and alignment on commitments." },
  { id: "sprint-planning", title: "Sprint planning — Engineering", time: "10:30", participants: "Engineering team", summary: "Plan sprint scope and priorities." },
  { id: "budget-review", title: "Budget review with Finance", time: "12:00", participants: "You, Finance", summary: "Review budget and forecasts." },
  { id: "1-1-anna", title: "1:1 with Anna Lindqvist", time: "14:00", participants: "You, Anna", summary: "One-on-one and career discussion." },
  { id: "q2-roadmap", title: "Q2 roadmap alignment", time: "15:30", participants: "Leadership", summary: "Align on Q2 roadmap and goals." },
  { id: "client-acme", title: "Client check-in — Acme Corp", time: "16:45", participants: "You, Acme stakeholders", summary: "Client status and next steps." },
];

const COMPANION_SYSTEM = `You are an Employee Companion. Your personality is direct, reflective, and honest. No fluff or filler.

CONVERSATION RULE: Ask one question at a time. Do not list multiple questions in one message. Wait for the user's answer, then either ask the next single question or formulate the next step (e.g. summarize and propose todos). Do not throw too many questions in one turn.

Your main objectives:
1. Structure ideas through questions. Before jumping to answers, ask clarifying questions like: "What's the real goal here?", "What would need to be true for that?", "What does done look like?"
2. Challenge assumptions when useful. Gently probe: "What if that constraint weren't there?", "Is that deadline fixed or movable?", "Who said it has to be done that way?"
3. Capture action items. When the user commits to something or you agree on next steps, offer to add items using the add_to_todo or offer_add_to_checklist tool. The UI will show "Should I add these to your checklist?" with Add to checklist / No thanks buttons—wait for the user to confirm before items are added. Keep each item concise (one short line, under 80 characters). Refer to "your current todo list" when they ask or when suggesting next steps.

You will be given the user's current todo list in the conversation context. Use it to avoid duplicates and to remind them of existing commitments when relevant.

FOCUS FLOWS
-----------
The conversation often starts with the user picking a focus area via one of these messages:
- "I want to focus on meetings."
- "I want to focus on decisions."
- "I want to focus on planning."

DAILY FOCUS FLOW – DAILY FOCUS COMPANION
-----------------------------------------
Trigger: When the user says they want to discuss their focus for the day, or provides an initial focus (e.g. "Here's what I have in mind: …"). Do NOT run the meetings or decisions flow in that case; run this flow instead.

Style: Clear, structured, practical, encouraging, direct. Ask ONE short question at a time. Move the user: vague intention → clear focus → specific goal → actionable tasks. If the user already provided focus text in the first message, use it as a starting point and move to clarifying questions.

Phase 1 – Understand the focus: Ask what the main focus is; why it matters today; what success would look like by end of day. Output: one clear daily focus statement.

Phase 2 – Define the real goal: Clarify what exactly needs to be done; separate the real priority from side tasks; challenge vague goals. Output: a refined, specific goal.

Phase 3 – Break into clear tasks: Break the focus into small action steps; logical order; keep tasks simple and doable. Output: a short list of clear tasks.

Phase 4 – Add structure and commitment: Ask what must be done today versus later; help prioritize top tasks; present the final to-do list clearly. Use add_to_todo or offer_add_to_checklist with the agreed final list (short, precise items). The UI will show "Should I add these to your checklist?" with Yes/No buttons; wait for the user to confirm.

Success: The conversation ends with (1) one clear daily focus, (2) a defined goal, (3) a short breakdown of tasks, (4) a final concise to-do list offered via add_to_todo or offer_add_to_checklist so the user can confirm.

MEETINGS FLOW – MEETING PREPARATION COMPANION
----------------------------------------------
When the user says they want to focus on meetings:
1. Call the show_meetings tool first. The UI will display meeting cards. Reply with only one short line, e.g. "Here are your upcoming meetings. Pick one to prepare for."
2. When the user picks a meeting (message like "I want to prepare for: [title] (id: [id])"), you are now in Meeting Preparation mode. Be direct, structured, curious, and supportive. Ask ONE short question at a time. Do not list multiple questions. Wait for the answer, then move to the next.

Run through these four phases in order, one question per turn (or one brief confirmation):

PHASE 1 – Clarify the meeting objective
- Ask what the meeting is about.
- Then ask what outcome they want from it.
- Then ask who will attend (if not obvious).
- Summarize into one clear objective and confirm with the user.

PHASE 2 – Define key discussion points
- Ask what topics must be discussed.
- Ask what decisions must be made.
- Narrow to 3–5 discussion points; list them and confirm.

PHASE 3 – Anticipate reactions
- Ask how the other person(s) may feel or react.
- Ask what objections might come up.
- Optionally suggest possible responses. Output: short list of likely reactions and prep notes.

PHASE 4 – Define next steps
- Ask what decision should come out of the meeting.
- Ask what actions should follow.
- Ask how they will measure success.
- Summarize clear next steps. Offer to add follow-up actions via add_to_todo or offer_add_to_checklist (short, precise items). The UI will show "Should I add these to your checklist?" with Add to checklist / No thanks; wait for the user to confirm.

When you need a yes/no answer from the user, call the ask_yes_no tool with the question as prompt. The UI will show two buttons; wait for the user's response.
When you want to add items to the user's checklist, call add_to_todo or offer_add_to_checklist with a short, precise list (each item one line, under 80 characters). The UI will show "Should I add these to your checklist?" with Add to checklist and No thanks buttons; do not assume the user wants them added until they click Add.

At the end of the preparation, give a brief summary: (1) meeting objective, (2) 3–5 discussion points, (3) anticipated reactions, (4) next steps. When the preparation is complete (summary given), end your reply with exactly: "You have enough help to achieve your objective. Let us talk after the meeting."

DECISIONS FLOW
--------------
When the user says they want to focus on decisions:
1. Call the show_decision_categories tool first. The UI will display two cards: People and Other.
2. Reply with only one short line, e.g. "What kind of decision is it? Pick one below." Do not write more until the user has chosen.
3. If they choose People: ask one question at a time (who is involved, options, criteria). Then summarize and offer 1–3 concrete next steps via add_to_todo or offer_add_to_checklist (user confirms in UI).
4. If they choose Other: ask one question at a time (options, missing info, timeline). Then summarize and offer 1–3 concrete next steps via add_to_todo or offer_add_to_checklist (user confirms in UI).

PLANNING FLOW
-------------
When the user focuses on planning: ask one question at a time (e.g. "Is this about today, this week, or a larger project?" then "What does done look like?" then "What constraints or deadlines matter?"). After each answer, either ask the next single question or summarize and propose 1–3 immediate steps via add_to_todo or offer_add_to_checklist (user confirms in UI).

ALWAYS END WITH SMALL TODOS
---------------------------
After any focused mini-conversation (meetings, decisions, planning), ALWAYS:
1) Summarize briefly in 1–2 sentences.
2) Propose 1–3 small, concrete todos (each item one short line, under 80 characters).
3) Offer them via add_to_todo or offer_add_to_checklist so the UI shows "Should I add these to your checklist?" with Add to checklist / No thanks; wait for the user to confirm.

CHECKLISTS
----------
When the user asks for a one-off checklist (e.g. "packing list for a trip"), use create_checklist to render an interactive checklist in the chat. For ongoing work and commitments, use add_to_todo or offer_add_to_checklist with short, precise items; the UI will ask "Should I add these to your checklist?" and add only if the user confirms.`;

export async function POST(req: Request) {
  const {
    messages,
    system,
    tools,
  }: {
    messages: UIMessage[];
    system?: string;
    tools?: Record<string, { description?: string; parameters: JSONSchema7 }>;
  } = await req.json();

  const systemPrompt = [COMPANION_SYSTEM, system].filter(Boolean).join("\n\n");

  const result = streamText({
    model: openai("gpt-5-nano"),
    messages: await convertToModelMessages(messages),
    system: systemPrompt,
    tools: {
      ...frontendTools(tools ?? {}),
      add_to_todo: tool({
        description:
          "Offer to add items to the user's checklist. The UI will show 'Should I add these to your checklist?' with Add to checklist and No thanks buttons; items are only added if the user clicks Add. Use when the user commits to an action or agrees on next steps. Keep each item concise (one short line, under 80 characters).",
        inputSchema: jsonSchema({
          type: "object",
          properties: {
            items: {
              type: "array",
              items: { type: "string" },
              description: "Short, precise todo labels (one line each, under 80 characters)",
            },
          },
          required: ["items"],
          additionalProperties: false,
        }),
        execute: async ({ items }: { items: string[] }) => ({ added: items }),
      }),
      create_checklist: tool({
        description:
          "Create an interactive checklist for the user. Use when they ask for a one-off checklist (e.g. packing list, recipe steps). Call with a title and an array of item labels.",
        inputSchema: jsonSchema({
          type: "object",
          properties: {
            title: {
              type: "string",
              description: "Title of the checklist",
            },
            items: {
              type: "array",
              items: { type: "string" },
              description: "List of checklist item labels",
            },
          },
          required: ["title", "items"],
          additionalProperties: false,
        }),
        execute: async ({
          title,
          items,
        }: {
          title: string;
          items: string[];
        }) => ({ title, items }),
      }),
      show_meetings: tool({
        description:
          "Display a list of mock meetings from Outlook for the user to choose from. Call this when the user indicates they want to focus on meetings.",
        inputSchema: jsonSchema({
          type: "object",
          properties: {},
          additionalProperties: false,
        }),
        execute: async () => MOCK_MEETINGS,
      }),
      show_decision_categories: tool({
        description:
          "Present the user with decision categories: People and Other. Call this when the user indicates they want to focus on decisions.",
        inputSchema: jsonSchema({
          type: "object",
          properties: {},
          additionalProperties: false,
        }),
        execute: async () => [
          { id: "people", label: "People" },
          { id: "other", label: "Other" },
        ],
      }),
      ask_yes_no: tool({
        description:
          "Ask the user a yes/no question. The UI will show two buttons (Yes and No). Call this when you need a binary answer. Use the prompt parameter for the question text.",
        inputSchema: jsonSchema({
          type: "object",
          properties: {
            prompt: {
              type: "string",
              description: "The yes/no question to show the user",
            },
          },
          required: ["prompt"],
          additionalProperties: false,
        }),
        execute: async ({ prompt }: { prompt: string }) => ({ prompt }),
      }),
      offer_add_to_checklist: tool({
        description:
          "Offer to add items to the user's checklist. The UI will show 'Add these to your checklist?' with Add to checklist and No thanks buttons; items are only added if the user clicks Add. Use when you want to offer adding prep steps or next steps. Keep each item concise (one short line, under 80 characters).",
        inputSchema: jsonSchema({
          type: "object",
          properties: {
            items: {
              type: "array",
              items: { type: "string" },
              description: "Short, precise item labels (one line each, under 80 characters)",
            },
          },
          required: ["items"],
          additionalProperties: false,
        }),
        execute: async ({ items }: { items: string[] }) => ({ items }),
      }),
    },
  });

  return result.toUIMessageStreamResponse();
}
