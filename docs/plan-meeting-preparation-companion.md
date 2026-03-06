# Plan: Meeting Preparation Companion

## Goal

1. **Button → Chat**: "Prepare with Agatha" (card3 footer) opens the chat and sends context. *(Already works.)*
2. **Chat**: Show the list of meetings and ask the user to **choose one** meeting to prepare for.
3. **Agent behavior**: Agatha follows a structured **Meeting Preparation Companion** flow (4 phases) so the user ends with a clear objective, discussion points, anticipated reactions, and next steps.

---

## 1. Button and opening the chat (done)

- **Current**: `handlePrepareWithAgatha` appends `"I want to focus on meetings."` and opens the chat panel. No change needed.
- **Optional**: You could append a message that includes "I want to focus on meetings. Show me my meetings." so the intent is explicit.

---

## 2. Show meetings list and “choose one” in the chat

**Requirement**: When the user enters the meetings flow, the chat must show the list of meetings and ask the user to pick one.

**Current state**:
- The API route has `show_meetings` tool that returns `MOCK_MEETINGS`.
- The agent is instructed to call `show_meetings` first when the user says they want to focus on meetings.
- The meetings tool UI (`MeetingsToolRender` in `components/assistant-ui/meetings-tool.tsx`) was set to `return null`, so the list is never shown.

**Fast path**:
- **Re-enable the meetings tool UI** in `components/assistant-ui/meetings-tool.tsx`: restore `MeetingsToolRender` so it renders the list of meetings (from the tool result) as clickable cards. When the user clicks a meeting, append a user message like `"I want to prepare for: [title] (id: [id])"` so the agent knows which meeting was chosen.
- **Keep agent instruction** in `app/api/chat/route.ts`: after calling `show_meetings`, the agent replies with one short line, e.g. “Here are your upcoming meetings. Pick one to prepare for.” No need to list meetings in text; the UI shows the cards.
- **Optional alignment**: Sync `MOCK_MEETINGS` in `route.ts` with the homepage card3 meetings (e.g. same titles/times) so the list is consistent, or leave as-is and document that chat uses API mock data.

**Result**: User clicks “Prepare with Agatha” → chat opens → agent calls `show_meetings` → UI shows meeting cards → user picks one → agent continues with the preparation flow for that meeting.

---

## 3. Meeting Preparation Companion – agent behavior (4 phases)

**Purpose**: Guide the user step-by-step so they have: (1) one clear meeting objective, (2) 3–5 discussion points, (3) anticipated reactions and prep notes, (4) clear next steps.

**Style**: Direct, structured, curious, supportive but honest. **One short question at a time.** No long blocks of questions.

### Phase 1 – Clarify the meeting objective

- Ask what the meeting is about.
- Ask what outcome the user wants.
- Ask who will attend (if not obvious).
- **Output**: One clear meeting objective (agent summarizes and confirms).

*Example output:* “Objective: Align with the team lead on project delays and agree on a recovery plan.”

### Phase 2 – Define key discussion points

- Ask what topics must be discussed.
- Ask what decisions must be made.
- Gently trim or merge so it’s focused.
- **Output**: 3–5 discussion points (agent lists them and confirms).

*Example:* 1) Current project status, 2) Main blockers, 3) Resource needs, 4) Decision on revised timeline.

### Phase 3 – Anticipate reactions

- Ask how the other person(s) may feel.
- Ask what objections may come up.
- Suggest possible responses if useful.
- **Output**: Short list of likely reactions and preparation notes.

*Example:* Concern about accountability; pushback on deadlines; possible emotional reaction to criticism.

### Phase 4 – Define next steps

- Ask what decision should come out of the meeting.
- Ask what actions should follow.
- Ask how success will be measured.
- **Output**: Clear action items (and optionally use `add_to_todo` for follow-ups).

*Example:* Agree on revised timeline; assign owner for blockers; schedule follow-up check.

### Success criteria

The conversation should end with:
- One clear meeting objective  
- 3–5 discussion points  
- Possible reactions prepared  
- Clear next steps  

**User value**: The user feels confident and structured before the meeting.

---

## 4. Implementation: system prompt and flow (fast way)

**File**: `app/api/chat/route.ts`

- **Replace or extend** the existing `MEETINGS FLOW` section in `COMPANION_SYSTEM` with the 4-phase Meeting Preparation Companion logic.
- **Instructions to add** (concise, for the model):
  1. When the user says they want to focus on meetings: call `show_meetings` first; reply with one short line asking them to pick one meeting (the UI will show the list).
  2. When the user picks a meeting (e.g. “I want to prepare for: [title]”): restate the meeting briefly, then run through the 4 phases **one question at a time**:
     - **Phase 1**: Ask what the meeting is about, then what outcome they want, then who’s attending. Summarize into one objective.
     - **Phase 2**: Ask what topics and decisions matter; narrow to 3–5 discussion points; list and confirm.
     - **Phase 3**: Ask how the other person might feel and what objections might appear; add brief prep notes.
     - **Phase 4**: Ask what decision and actions should come out; how they’ll measure success; summarize next steps and optionally call `add_to_todo` for follow-ups.
  3. Keep replies short. One question per turn (or one small confirmation). No long lists of questions.
  4. At the end, give a brief summary: objective, discussion points, reactions, next steps.

**No new tools or APIs** are required; only system prompt changes and re-enabling the meetings tool UI.

---

## 5. File and task summary

| Item | Action |
|------|--------|
| `app/homepage/page.tsx` | No change (button already opens chat and sends “I want to focus on meetings.”). |
| `components/assistant-ui/meetings-tool.tsx` | Re-enable `MeetingsToolRender`: render the list of meetings from the tool result as clickable cards; on click, append user message “I want to prepare for: [title] (id: [id])”. |
| `app/api/chat/route.ts` | Replace/extend the MEETINGS FLOW in `COMPANION_SYSTEM` with the 4-phase Meeting Preparation Companion (objective → discussion points → reactions → next steps). One question at a time, direct and structured. |
| Optional | Align `MOCK_MEETINGS` in `route.ts` with homepage card3 meetings for consistency. |

---

## 6. Order of work (fast path)

1. **Re-enable meetings tool UI** so the list appears and user can pick one.
2. **Update system prompt** in `route.ts` with the 4-phase flow and style (one question at a time, success criteria).
3. **Test**: Click “Prepare with Agatha” → see meetings → pick one → go through phases until summary.

No new routes, no new tools; only prompt + UI restoration.
