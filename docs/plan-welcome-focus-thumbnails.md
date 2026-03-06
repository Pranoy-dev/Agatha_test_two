# Welcome Focus and Meeting Thumbnails – Plan

## Goal

1. **Visualize the three focus areas differently** – Replace the current three plain buttons (Meetings, Decisions, Planning) with a clearer, more informative layout (e.g. sections with headings and cards).
2. **Show "3 meetings" and the three meeting thumbnails on the welcome screen** – Display a Meetings section that shows the count (e.g. "3 meetings") and the three meeting cards (from mock data) so users can click a meeting directly without sending "I want to focus on meetings" first. Same idea for Decisions (show People / Other) and Planning.
3. **Keep suggestions above the chat** – The entire welcome block (date, title, focus sections) remains in the thread viewport above the composer; no change to the order of thread content vs. composer.

---

## Current state

- **ThreadWelcome** in `components/assistant-ui/thread.tsx`: Renders date, title "What do you want to focus first?", then **ThreadFocusOptions** (three buttons in a grid: Meetings, Decisions, Planning). Each button uses `ThreadPrimitive.Suggestion` with a prompt and sends that message on click.
- **Meeting thumbnails**: Used only after the user clicks "Meetings" and the model calls `show_meetings`; the tool UI in `meetings-tool.tsx` renders the cards. Mock data lives in `components/companion/mockMeetings.ts` (3 meetings).
- **Decisions**: Similarly, "People" and "Other" cards appear only after the user clicks "Decisions" and the model calls `show_decision_categories`.

---

## 1. Redesign welcome layout (visualize differently)

**File:** `testdemo/components/assistant-ui/thread.tsx`

- Replace the single grid of three buttons with **three distinct sections** (or a clear visual hierarchy):
  - **Section 1 – Meetings:** Heading like "Meetings" with subtitle "3 meetings" (or "Your meetings") and the **three meeting thumbnail cards** inline (see below).
  - **Section 2 – Decisions:** Heading "Decisions" with subtitle (e.g. "What kind of decision?") and **two cards: "People" and "Other"** (same style as in decisions-tool, or a compact card style).
  - **Section 3 – Planning:** Heading "Planning" with a short line (e.g. "Plan your day or project") and **one primary action** (e.g. a "Start planning" card or button that sends "I want to focus on planning.").
- Layout: Stack the three sections vertically (Meetings, then Decisions, then Planning), each with its own heading and content. Keeps everything above the chat and scrollable if needed.
- Use consistent spacing and borders so each section is clearly separated. Reuse or mirror the card styles from `meetings-tool.tsx` and `decisions-tool.tsx`.

---

## 2. Show "3 meetings" and three meeting thumbnails on welcome

**Data:** Use `components/companion/mockMeetings.ts` in the welcome component. No API call needed on empty thread.

**UI:**

- In the **Meetings section** of the welcome:
  - Render a heading (e.g. "Meetings") and a line such as **"3 meetings"** (derive count from `mockMeetings.length` or hardcode "3 meetings").
  - Below that, render the **three meeting cards** (same structure as in meetings-tool: title, time, summary, clickable). Reuse the card markup from `meetings-tool.tsx` or extract a small `MeetingCard` component used both in the tool and on the welcome screen.
- **On meeting card click:** Append a user message so the companion can help prepare (e.g. `I want to prepare for: ${meeting.title} (id: ${meeting.id})`). Use `useAui()` from `@assistant-ui/react` in the welcome (or in a child component that renders the meeting cards) and call `aui.thread().append({ role: "user", content: [{ type: "text", text: "..." }] })` on card click.
- Label the meetings block clearly as from Outlook (mock), e.g. "From Outlook (mock):" or "Pulled from Outlook (mock data):".

**Component structure:**

- Import `mockMeetings` in the welcome and render the three cards in the Meetings section; use `useAui()` in the welcome component (it runs under `AssistantRuntimeProvider`) to handle click and append. Optionally extract a reusable `WelcomeMeetingCards` component that takes meetings and an onSelect callback.

---

## 3. Decisions and Planning on welcome

- **Decisions section:** Show the two options **"People"** and **"Other"** as two clickable cards. On click, append the user message `"People"` or `"Other"` via `useAui().thread().append(...)`.
- **Planning section:** One clear CTA (e.g. card or button "Start planning" or "Plan my day") that sends `"I want to focus on planning."` using `ThreadPrimitive.Suggestion` or a manual append.

---

## 4. Keep suggestions above the chat

- The welcome content lives inside the existing **ThreadWelcome** block, which is rendered inside `ThreadPrimitive.Viewport` when the thread is empty. The **Composer** stays in `ThreadPrimitive.ViewportFooter` (sticky at the bottom). Order remains: viewport (welcome when empty, or messages) → viewport footer (composer). Only the *content* of the welcome changes. Ensure the viewport has `min-h-0` and `overflow-y-auto` so the new sections scroll above the composer on small viewports.

---

## 5. File and change summary

| Item | Where |
|------|--------|
| Welcome layout (sections) | `thread.tsx`: Replace ThreadFocusOptions with three sections (Meetings, Decisions, Planning), each with heading and content. |
| Meeting count + thumbnails | Same file or new `WelcomeMeetingCards.tsx`: Use mockMeetings, show "3 meetings" and three cards; on card click call aui.thread().append(...). |
| Reusable meeting card | Optional: extract from meetings-tool or duplicate in welcome so each meeting is a clickable card (title, time, summary). |
| Decisions on welcome | In thread welcome: two cards "People" / "Other"; on click append "People" or "Other". |
| Planning on welcome | In thread welcome: one CTA that sends "I want to focus on planning." |
| useAui in welcome | ThreadWelcome (or a child that renders the cards) must run inside AssistantRuntimeProvider; already the case. |

---

## 6. Implementation order

1. **Refactor welcome structure** – In thread.tsx, replace the single grid with three sections (Meetings, Decisions, Planning) and headings.
2. **Add meeting count and thumbnails** – In the Meetings section, import mockMeetings, show "3 meetings", and render three meeting cards with click handler using useAui().thread().append. Optionally extract MeetingCard for reuse.
3. **Add Decisions cards on welcome** – In the Decisions section, render "People" and "Other" cards; on click append the corresponding text.
4. **Add Planning CTA** – In the Planning section, single card/button that sends "I want to focus on planning."
5. **Polish** – Ensure "From Outlook (mock)" near the meeting cards; ensure spacing and scroll behavior keep suggestions above the chat.

---

## 7. Notes

- For meeting and decision cards, use a custom click handler with `aui.thread().append(...)` so the message format matches what the companion expects. **ThreadPrimitive.Suggestion** can still be used for the Planning CTA.
- **mockMeetings** is client-safe; use it directly in the welcome component.
- Keep focus order and aria-labels on the new cards/buttons for accessibility.
