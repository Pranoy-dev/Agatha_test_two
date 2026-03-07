# Profile Modal – Implementation Plan

## Overview

1. **Trigger**: Sidebar "Profile" button opens a modal.
2. **Content**: Profile section with 16 Personalities type + badge system (strengths, weaknesses, improvement) — an AI-driven "personality collection".
3. **Design**: Apple-like, space-optimised, minimal chrome.

---

## Part 1: Profile Button → Modal

### 1.1 Where to put state and modal

- **Option A (recommended)**: Keep everything in `AgathaSidebar`.  
  - Add `const [profileOpen, setProfileOpen] = useState(false)`.  
  - Wrap the Profile `SidebarMenuButton` in a click handler that calls `setProfileOpen(true)` (no navigation).  
  - Render a `Dialog` (or `Sheet`) next to the sidebar; when `profileOpen` is true, show the Profile modal content.  
- **Why**: Sidebar is already client-side; no need to lift state to layout or use route/context.

### 1.2 Dialog vs Sheet

- **Dialog**: Centered overlay, good for a focused “profile” view. Matches existing “Focuses” modal pattern in `page.tsx`.
- **Sheet**: Slide-in panel (e.g. from right). More “Apple” for secondary views; can feel more space-efficient on narrow viewports.
- **Recommendation**: Use **Dialog** for consistency with the app and simpler layout; style it in an Apple-like way (see Part 2). If you later want a slide panel on mobile, you can swap to `Sheet` for small breakpoints only.

### 1.3 Code changes

- **File**: `testdemo/components/layout/agatha-sidebar.tsx`
  - Add `"use client"` if not already (it is).
  - `import { useState } from "react"`.
  - Import Dialog (and optionally Sheet):  
    `Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription` from `@/components/ui/dialog`.
  - Add state: `const [profileModalOpen, setProfileModalOpen] = useState(false)`.
  - On the **Profile** `SidebarMenuButton`, add `onClick={() => setProfileModalOpen(true)}` (and optionally `asChild` + a wrapper `<button>` if the component doesn’t forward onClick).
  - Render:
    - `<Dialog open={profileModalOpen} onOpenChange={setProfileModalOpen}>`
    - `<DialogContent className="...">` (Apple-style classes, see below)
    - Inside: a new **Profile modal content** component (see 1.4).

- **New component**: `testdemo/components/profile/ProfileModalContent.tsx` (or `ProfileModal.tsx` that exports the inner content).
  - This component receives no props (or optionally `onClose`) and contains:
    - Profile header (avatar, name, optional subtitle).
    - 16 Personalities type block.
    - Badge sections: Strengths, Weaknesses, Improvement needed.
  - Data can be hardcoded at first; later wired to context/API/localStorage for “personality collection by AI”.

### 1.4 Accessibility

- Use `DialogTitle` and `DialogDescription` so screen readers get a clear modal purpose.
- Ensure focus moves into the dialog when opened and is trapped until closed (Radix Dialog does this by default).
- Close button: keep the existing Dialog close (X) and/or a “Done” button.

---

## Part 2: Profile Section & Personality Collection Design

### 2.1 Conceptual model: “Personality collection by AI”

- The profile is a **collection** of traits and insights the system (or AI) has inferred or the user has set.
- **16 Personalities** type is the main “category” (e.g. Advocate INFJ, Mediator INFP).
- **Badges** are short, scannable traits in three groups:
  - **Strengths** (e.g. Empathetic, Strategic, Calm under pressure).
  - **Weaknesses** (e.g. Overthinking, Avoids conflict).
  - **Improvement needed** (e.g. Delegation, Saying no).
- Future: badges can be added/removed by AI suggestions or user edits; for the plan, static data is enough.

### 2.2 16 Personalities integration

- **No external API required for v1.** Use a static list of the 16 types (e.g. Architect INTJ, Logician INTP, …, Entertainer ESFP) and store the **current type** in component state or (later) in user profile context/localStorage.
- **Data structure** (example):

```ts
type PersonalityTypeId =
  | "INTJ" | "INTP" | "ENTJ" | "ENTP"
  | "INFJ" | "INFP" | "ENFJ" | "ENFP"
  | "ISTJ" | "ISFJ" | "ESTJ" | "ESFJ"
  | "ISTP" | "ISFP" | "ESTP" | "ESFP";

const PERSONALITY_TYPES: Record<PersonalityTypeId, { name: string; group: "Analyst" | "Diplomat" | "Sentinel" | "Explorer" }> = {
  INTJ: { name: "Architect", group: "Analyst" },
  INTP: { name: "Logician", group: "Analyst" },
  // ... rest
};
```

- **UI**: One clear “personality” block:
  - Show selected type (e.g. “Advocate · INFJ”) with optional short tagline.
  - Optional: dropdown or “Change type” to switch type (for testing or future onboarding).
- **Later**: If you add an API (e.g. 16personalities-style or Devil.ai), you can replace this static map with API-driven type + optional traits.

### 2.3 Badge sections (Strengths, Weaknesses, Improvement needed)

- **Three sections**, each with a short label and a list of **Badge** components (use existing `Badge` from `@/components/ui/badge`).
- **Semantic styling**:
  - **Strengths**: e.g. green tint (e.g. `border-[#86EFAC]/50 bg-[#F0FDF4] text-[#2D6A4F]` to align with “Next in” badge).
  - **Weaknesses**: e.g. soft amber/orange or neutral gray (not harsh red).
  - **Improvement needed**: e.g. blue or neutral with a distinct border so it’s clearly “growth”, not negative.
- **Interaction**: For v1, badges are display-only. Later: add/remove via small +/− or “Suggest more” (AI) without cluttering the Apple-style layout.

### 2.4 Content structure (inside modal)

- **Top**: Compact profile identity  
  - Optional avatar (use `Avatar` from `@/components/ui/avatar`), name, role/team (placeholder is fine).
- **Block 1 – Personality type**  
  - Title: “Personality type” or “16 Personalities”.  
  - Value: e.g. “Advocate · INFJ” (and optional group: “Diplomat”).
- **Block 2 – Strengths**  
  - Label: “Strengths”.  
  - Row of Badges (wrap with `flex flex-wrap gap-1.5` or similar).
- **Block 3 – Weaknesses**  
  - Label: “Weaknesses”.  
  - Row of Badges.
- **Block 4 – Improvement needed**  
  - Label: “Improvement needed”.  
  - Row of Badges.
- **Bottom**: Optional “Done” button or rely on overlay/close for dismissal.

Use **semantic headings** (e.g. `DialogTitle` for modal title, then `h2`/`h3` or labelled sections) so the layout is clear and accessible.

---

## Part 3: Apple-like, Space-optimised Design

### 3.1 Research takeaways

- **Apple HIG**: Modals are focused, minimal, clear exit, no deep hierarchy. Prefer single-purpose.
- **Typography**: System-style sans (e.g. SF Pro–like). You already use Geist/Epilogue; for this modal, stick to one clean sans — e.g. `font-sans` or existing `font-sans-home`, with clear hierarchy (one strong title, muted body).
- **Spacing**: Generous padding, consistent gaps (e.g. 16–24px between sections), avoid cramming.
- **Glass / blur**: Optional; if you use it, apply to overlay (e.g. `backdrop-blur-sm` on overlay) and/or a very subtle frosted panel behind the modal content. Don’t over-blur; keep content readable.
- **Colour**: Neutrals (white/off-white background, dark gray text), one accent (e.g. green for strengths, or your existing `#2D6A4F`). Avoid noisy gradients in the modal.

### 3.2 Concrete design tokens (Tailwind / className)

- **Modal container**
  - Max width: e.g. `max-w-md` or `max-w-lg` so it doesn’t feel huge.
  - Padding: `px-6 sm:px-8`, `py-6 sm:py-8`.
  - Background: `bg-white` or `bg-[#FAFAFA]` (or a CSS variable like `bg-background`).
  - Border radius: `rounded-2xl` or `rounded-xl` for a soft Apple feel.
  - Shadow: single soft shadow, e.g. `shadow-xl` or custom `shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)]`.

- **Overlay**
  - `bg-black/40` or `bg-black/30` and `backdrop-blur-sm` (like Focuses dialog).

- **Typography**
  - Modal title: `text-xl font-semibold tracking-tight text-[#1C1917]` (or `text-foreground`).
  - Section labels: `text-[11px] font-medium uppercase tracking-wider text-muted-foreground` or `text-xs text-neutral-500`.
  - Body: `text-[15px] leading-relaxed text-[#1C1917]`.

- **Spacing**
  - Between sections: `space-y-6` or `gap-6`.
  - Between label and badges: `gap-2` or `gap-1.5`.
  - Internal padding of blocks: avoid extra padding if the modal padding is already generous.

- **Close button**
  - Keep top-right X; style to be minimal (e.g. `rounded-full` hover state, `text-neutral-400` → `text-neutral-600` on hover).

### 3.3 Space optimisation

- Use a **single column**, no sidebar inside the modal.
- Short labels; badge text short (one or two words).
- Optional: “Show more” for long badge lists so the first view is 3–5 badges per section.
- No redundant borders; use spacing and subtle dividers only if needed (e.g. `border-t border-neutral-100` between sections).

### 3.4 Responsiveness

- Modal: `max-w-[calc(100%-2rem)]` or similar so it doesn’t touch viewport edges on mobile.
- Padding and font sizes: slightly smaller on small screens (`px-4 py-5` on base, `sm:px-6 sm:py-6`).
- Badges: wrap naturally with `flex flex-wrap gap-1.5`.

---

## Implementation Order

1. **Wire Profile → modal**  
   In `agatha-sidebar.tsx`: state, onClick on Profile, render `Dialog` with a placeholder content (e.g. “Profile” title + “Coming soon” or a simple paragraph). Verify open/close and focus behaviour.

2. **Add Profile modal content component**  
   Create `ProfileModalContent.tsx` with the structure: header (avatar + name), personality type block, three badge sections. Use static data (one type, 3–5 badges per section). Use existing `Badge` and `Avatar`.

3. **Apply Apple-style styling**  
   Apply Part 3 tokens to `DialogContent` and inner sections (radius, padding, typography, shadow, overlay blur). Tweak until it feels clean and space-optimised.

4. **Refine content and semantics**  
   Add proper `DialogTitle` and `DialogDescription`, section headings/labels, and optional “Done” button. Test with keyboard and screen reader.

5. **Optional later**  
   - Persist selected personality type and badges (context or localStorage).  
   - “Change type” or onboarding flow.  
   - AI-suggested badges (separate feature).  
   - Swap to Sheet on mobile if desired.

---

## File Summary

| File | Action |
|------|--------|
| `testdemo/components/layout/agatha-sidebar.tsx` | Add state, Profile onClick, render Dialog + ProfileModalContent. |
| `testdemo/components/profile/ProfileModalContent.tsx` | New: profile header, 16 type block, 3 badge sections; static data. |
| `testdemo/components/profile/personality-types.ts` (optional) | New: `PERSONALITY_TYPES` map and type definitions. |
| `testdemo/components/ui/dialog.tsx` | No change required; use existing Dialog. |
| `testdemo/components/ui/badge.tsx` | No change; use existing Badge with custom classNames for strength/weakness/improvement. |

---

## Design reference (quick)

- **16 types**: Architect (INTJ), Logician (INTP), Commander (ENTJ), Debater (ENTP), Advocate (INFJ), Mediator (INFP), Protagonist (ENFJ), Campaigner (ENFP), Logistician (ISTJ), Defender (ISFJ), Executive (ESTJ), Consul (ESFJ), Virtuoso (ISTP), Adventurer (ISFP), Entrepreneur (ESTP), Entertainer (ESFP).
- **Apple**: Clean sans, lots of white space, subtle shadows, rounded corners, minimal borders, one accent colour, system-like controls.

This plan gives you a clear path from “Profile button” → “Apple-like profile modal with 16 Personalities and strength/weakness/improvement badges” without requiring external APIs for the first version.
