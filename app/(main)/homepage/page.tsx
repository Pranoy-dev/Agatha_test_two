"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { Check, Lock, ThumbsUp, ThumbsDown, ChevronRight, MessageCircle, Info } from "lucide-react";
import { AssistantRuntimeProvider, useAui } from "@assistant-ui/react";
import {
  useChatRuntime,
  AssistantChatTransport,
} from "@assistant-ui/react-ai-sdk";
import { lastAssistantMessageIsCompleteWithToolCalls } from "ai";
import { Thread } from "@/components/assistant-ui/thread";
import { ChecklistToolUI } from "@/components/assistant-ui/checklist-tool";
import { AddToTodoToolUI } from "@/components/assistant-ui/add-to-todo-tool";
import { MeetingsToolUI } from "@/components/assistant-ui/meetings-tool";
import { DecisionsToolUI } from "@/components/assistant-ui/decisions-tool";
import { AskYesNoToolUI } from "@/components/assistant-ui/ask-yes-no-tool";
import { OfferAddToChecklistToolUI } from "@/components/assistant-ui/offer-add-to-checklist-tool";
import { TodoContextProvider } from "@/components/companion/TodoContextProvider";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TodoList } from "@/components/companion/TodoList";
import { useTodoStore } from "@/lib/todo-store";
import { cn } from "@/lib/utils";
import { Bar, BarChart, CartesianGrid, XAxis, Cell, Rectangle, LabelList } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const TOTAL_CARDS = 5;

const FEELING_OPTIONS = [
  { value: "safe", label: "A) Feel safe with them", shortLabel: "Feel safe" },
  { value: "worried", label: "B) Be slightly worried", shortLabel: "Slightly worried" },
  { value: "alone", label: "C) Start running alone", shortLabel: "Running alone" },
] as const;

const TEAM_MEMBERS = [
  { dot: "bg-[#22C55E]", name: "Anna Lindqvist", answer: "Feel safe", badgeClass: "bg-[#DCFCE7] text-[#166534]" },
  { dot: "bg-[#F59E0B]", name: "Marcus Karlsson", answer: "Slightly worried", badgeClass: "bg-[#FEF3C7] text-[#92400E]" },
  { dot: "bg-[#EF4444]", name: "Sara Berg", answer: "Running alone", badgeClass: "bg-[#FEE2E2] text-[#991B1B]" },
  { dot: "bg-[#22C55E]", name: "Johan Ekström", answer: "Feel safe", badgeClass: "bg-[#DCFCE7] text-[#166534]" },
  { dot: "bg-[#F59E0B]", name: "Petra Holm", answer: "Slightly worried", badgeClass: "bg-[#FEF3C7] text-[#92400E]" },
] as const;

const PERSONALITY_TIPS: Record<string, string> = {
  Reflective: "Take five minutes before your first meeting to note one intention. Your reflective style benefits from a clear anchor so the day doesn't pull you in too many directions.",
  Direct: "You prefer to move fast — today has four back-to-back meetings. Block 10 minutes after the last one to decompress and decide what actually needs a follow-up.",
  Collaborative: "Your calendar is full of people time. Schedule one 15-minute slot for solo focus so you don't end the day without progress on your own priorities.",
  Analytical: "The data is clear: Marcus has been waiting 11 days. Your strength is seeing patterns — use it to address the overdue commitment before it becomes a habit.",
};

const TEAM_CHART_CONFIG = {
  count: { label: "People" },
  "Feel safe": { label: "Feel safe", color: "#22C55E" },
  "Slightly worried": { label: "Slightly worried", color: "#F59E0B" },
  "Running alone": { label: "Running alone", color: "#EF4444" },
} satisfies ChartConfig;

const PULSE_TIPS: Record<string, { person: string; team: string }> = {
  feelSafe: {
    person: "You seem comfortable with your team. Try helping someone who might be struggling this week.",
    team: "Strong trust signal detected. Reinforce this by recognizing what is working well in the team.",
  },
  slightlyWorried: {
    person: "Something may feel uncertain. A quick conversation with a teammate can often remove small doubts.",
    team: "Some team members may feel unsure. Clarifying expectations or priorities this week may help.",
  },
  panicking: {
    person: "If something feels overwhelming, try breaking the problem into one small step and asking for help early.",
    team: "Stress may be building in the team. Consider checking workload balance or unresolved blockers.",
  },
  trustLow: {
    person: "If collaboration feels difficult, focus on solving one problem together with someone in the team.",
    team: "Trust often grows from small wins. Encourage short collaborations rather than isolated work.",
  },
  collaborationStrong: {
    person: "Teams grow stronger when knowledge is shared. Consider documenting something useful you learned.",
    team: "High collaboration detected. Capture what works and repeat the pattern in upcoming projects.",
  },
};

function getTeamChartData(feelingRating: string | null) {
  const counts: Record<string, number> = {
    "Feel safe": 0,
    "Slightly worried": 0,
    "Running alone": 0,
  };
  TEAM_MEMBERS.forEach((m) => {
    counts[m.answer] = (counts[m.answer] ?? 0) + 1;
  });
  if (feelingRating) {
    const userLabel = FEELING_OPTIONS.find((o) => o.value === feelingRating)?.shortLabel;
    if (userLabel) counts[userLabel] = (counts[userLabel] ?? 0) + 1;
  }
  const answerColors: Record<string, string> = {
    "Feel safe": "#22C55E",
    "Slightly worried": "#F59E0B",
    "Running alone": "#EF4444",
  };
  const total = FEELING_OPTIONS.reduce((s, o) => s + (counts[o.shortLabel] ?? 0), 0);
  const chartData = FEELING_OPTIONS.map((o) => {
    const count = counts[o.shortLabel] ?? 0;
    return {
      answer: o.shortLabel,
      count,
      percent: total > 0 ? Math.round((count / total) * 100) : 0,
      fill: answerColors[o.shortLabel] ?? "#94A3B8",
    };
  });
  const userBarIndex = feelingRating
    ? FEELING_OPTIONS.findIndex((o) => o.value === feelingRating)
    : -1;
  const maxCount = Math.max(...chartData.map((d) => d.count));
  const maxLabel = chartData.find((d) => d.count === maxCount)?.answer ?? "";
  const hasMajority = total > 0 && maxCount > total / 2;

  let teamTip: string;
  if (maxLabel === "Feel safe" && hasMajority) {
    teamTip = PULSE_TIPS.collaborationStrong.team;
  } else if (maxLabel === "Running alone" && (hasMajority || maxCount >= 2)) {
    teamTip = PULSE_TIPS.trustLow.team;
  } else if (!hasMajority && total > 0) {
    teamTip = PULSE_TIPS.slightlyWorried.team;
  } else {
    teamTip = PULSE_TIPS.collaborationStrong.team;
  }

  let personalTip = "";
  if (feelingRating === "safe") {
    personalTip = PULSE_TIPS.feelSafe.person;
  } else if (feelingRating === "worried") {
    personalTip = PULSE_TIPS.slightlyWorried.person;
  } else if (feelingRating === "alone") {
    personalTip = PULSE_TIPS.panicking.person;
  }

  // Team score 1–10 from same distribution as chart: Feel safe = 10, Slightly worried = 5, Running alone = 2
  const feelSafeCount = counts["Feel safe"] ?? 0;
  const worriedCount = counts["Slightly worried"] ?? 0;
  const aloneCount = counts["Running alone"] ?? 0;
  const teamScore =
    total > 0
      ? Math.round(
          Math.min(10, Math.max(1, (feelSafeCount * 10 + worriedCount * 5 + aloneCount * 2) / total))
        )
      : null;

  return { chartData, teamTip, personalTip, userBarIndex, teamScore };
}

function useLiveClock() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const format = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
      setDate(
        now.toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );
    };
    format();
    const id = setInterval(format, 10000);
    return () => clearInterval(id);
  }, []);

  return { time, date };
}

function useTimeUntilMidnight() {
  const [remaining, setRemaining] = useState("");

  useEffect(() => {
    const format = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const ms = end.getTime() - now.getTime();
      if (ms <= 0) {
        setRemaining("0h");
        return;
      }
      const h = Math.floor(ms / (1000 * 60 * 60));
      const m = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
      setRemaining(m > 0 ? `${h}h ${m}m` : `${h}h`);
    };
    format();
    const id = setInterval(format, 60000);
    return () => clearInterval(id);
  }, []);

  return remaining;
}

function HomepageWithChat() {
  const transport = useMemo(
    () =>
      new AssistantChatTransport({
        api: "/api/chat",
      }),
    []
  );
  const runtime = useChatRuntime({
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
    transport,
  });
  const chatPanelRef = useRef<HTMLDivElement>(null);
  const [chatPanelOpen, setChatPanelOpen] = useState(false);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <TodoContextProvider />
      <ChecklistToolUI />
      <AddToTodoToolUI />
      <MeetingsToolUI />
      <DecisionsToolUI />
      <AskYesNoToolUI />
      <OfferAddToChecklistToolUI />
      <div className="flex h-dvh w-full flex-col font-sans-home text-sm text-[#1C1917] lg:flex-row">
        <div className="flex-1 min-w-0 overflow-y-auto">
          <HomepageContent
            chatPanelRef={chatPanelRef}
            onOpenChatPanel={() => setChatPanelOpen(true)}
          />
        </div>
        {chatPanelOpen ? (
          <div
            ref={chatPanelRef}
            className="flex w-full shrink-0 flex-col border-l border-black/[0.08] bg-background lg:max-w-md"
          >
            <div className="flex items-center justify-between border-b border-black/[0.08] px-4 py-3">
              <h2 className="text-sm font-semibold text-foreground">Agatha</h2>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                onClick={() => setChatPanelOpen(false)}
                aria-label="Collapse chat"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
            <div className="flex min-h-0 flex-1 flex-col">
              <Thread minimalWelcome />
            </div>
          </div>
        ) : (
          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => setChatPanelOpen(true)}
                  className={cn(
                    "flex shrink-0 items-center justify-center",
                    "w-8 min-h-[3.5rem] lg:min-h-0 lg:h-full lg:w-9",
                    "rounded-l-xl border border-r-0 border-black/[0.06]",
                    "bg-[#FDFCFA] shadow-[0_0_0_1px_rgba(0,0,0,0.03)]",
                    "text-[#78716C] transition-colors duration-200",
                    "hover:bg-[#F5F2ED] hover:text-[#2D6A4F] hover:border-[#2D6A4F]/20",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]/30 focus-visible:ring-offset-2"
                  )}
                  aria-label="Open Agatha chat"
                >
                  <MessageCircle className="size-5 shrink-0" strokeWidth={1.75} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="left" sideOffset={12} className="font-medium">
                Chat with Agatha
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </AssistantRuntimeProvider>
  );
}

function HomepageContent({
  chatPanelRef,
  onOpenChatPanel,
}: {
  chatPanelRef: React.RefObject<HTMLDivElement | null>;
  onOpenChatPanel: () => void;
}) {
  const aui = useAui();
  const todoCount = useTodoStore((s) => s.items.length);
  const [feelingSubmitted, setFeelingSubmitted] = useState(false);
  const [feelingRating, setFeelingRating] = useState<string | null>(null);
  const [doneSet, setDoneSet] = useState<Set<string>>(new Set());
  const [showCompletion, setShowCompletion] = useState(false);
  const [checklistModalOpen, setChecklistModalOpen] = useState(false);
  const [focusText, setFocusText] = useState("");
  const { time, date } = useLiveClock();
  const timeUntilMidnight = useTimeUntilMidnight();

  const markDone = (id: string) => {
    setDoneSet((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      if (next.size === TOTAL_CARDS) {
        setTimeout(() => setShowCompletion(true), 400);
      }
      return next;
    });
  };

  const toggleCard = (id: string) => {
    if (!doneSet.has(id)) return;
    setDoneSet((prev) => {
      const next = new Set(prev);
      next.delete(id);
      setShowCompletion(false);
      return next;
    });
  };

  const scrollChatIntoView = () => {
    setTimeout(() => {
      chatPanelRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const handleDiscussWithAgatha = (initialFocus?: string) => {
    onOpenChatPanel();
    const trimmed = initialFocus?.trim();
    const message =
      trimmed && trimmed.length > 0
        ? `I'd like to discuss my focus for the day. Here's what I have in mind: ${trimmed}`
        : "I'd like to discuss my focus for the day.";
    aui.thread().append({
      role: "user",
      content: [{ type: "text", text: message }],
    });
    scrollChatIntoView();
  };

  const handlePrepareWithAgatha = () => {
    onOpenChatPanel();
    aui.thread().append({
      role: "user",
      content: [{ type: "text", text: "I want to focus on meetings." }],
    });
    scrollChatIntoView();
  };

  return (
    <div className="min-h-dvh w-full bg-[#F5F2ED] font-sans-home text-sm text-[#1C1917]">
      {/* Paper texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <main className="relative z-10 w-full max-w-5xl mx-auto overflow-y-auto px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-12">
        {/* Header: aligned with cards (same max-width) */}
        <div className="w-full max-w-[780px] flex flex-col gap-4 mb-6 sm:mb-8 md:mb-9 sm:flex-row sm:justify-between sm:items-end">
          <div className="flex items-center gap-6 sm:gap-8">
            <h1 className="font-serif-home text-2xl font-normal text-[#1C1917] sm:text-[28px]">
              Good morning, <em className="italic text-[#2D6A4F]">Victor.</em>
            </h1>
            <Button
              variant="outline"
              size="sm"
              className="shrink-0 rounded-lg border-0 bg-[#2D6A4F] text-sm font-medium text-white hover:opacity-90 hover:bg-[#2D6A4F]"
              onClick={() => setChecklistModalOpen(true)}
              aria-label="Open Focuses"
            >
              Focuses
              {todoCount > 0 && (
                <Badge className="ml-1.5 shrink-0 border-0 bg-white/20 text-white text-xs font-medium hover:bg-white/30">
                  {todoCount}
                </Badge>
              )}
            </Button>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <div className="font-serif-home text-xl text-[#1C1917] sm:text-[22px]">
              {time}
            </div>
            <div className="text-[11px] text-[#78716C] mt-0.5 tracking-wide">
              {date}
            </div>
          </div>
        </div>

        <Dialog open={checklistModalOpen} onOpenChange={setChecklistModalOpen}>
          <DialogContent
            className="max-w-lg max-h-[85vh] flex flex-col p-0 gap-0"
            overlayClassName="backdrop-blur-sm"
          >
            <DialogHeader className="px-6 pt-6 pb-2">
              <DialogTitle>Focuses</DialogTitle>
            </DialogHeader>
            <div className="flex-1 min-h-[320px] min-w-0 overflow-y-auto px-6 pb-6">
              <TodoList groupByDate />
            </div>
          </DialogContent>
        </Dialog>

        {!showCompletion ? (
          <div className="flex flex-col gap-3 sm:gap-4 w-full max-w-[780px]">
            {/* Card 1: Wisdom (personality-based tip) — first */}
            <BriefCard
              id="card1"
              num={1}
              title="Personal development"
              titleHint={
                <TooltipProvider delayDuration={200}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="inline-flex size-4 shrink-0 cursor-default items-center justify-center rounded-full p-0 text-[#78716C] hover:text-[#1C1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]/30 focus-visible:ring-offset-1 [&_svg]:size-[11px]" aria-label="Why this recommendation">
                        <Info className="shrink-0" strokeWidth={2.25} />
                      </span>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="max-w-[240px] text-center">
                      Recommended based on your personality and team performance
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              }
              done={doneSet.has("card1")}
              onMarkDone={() => markDone("card1")}
              onHeaderClick={() => toggleCard("card1")}
              doneHint={
                timeUntilMidnight ? (
                  <Badge
                    variant="secondary"
                    className="shrink-0 border border-[#86EFAC]/50 bg-[#F0FDF4] text-[11px] font-medium normal-case tracking-normal text-[#2D6A4F] hover:bg-[#F0FDF4]"
                  >
                    Next in {timeUntilMidnight}
                  </Badge>
                ) : null
              }
            >
              <p className="font-serif-home text-base leading-relaxed text-[#1C1917] mb-4 md:text-[17px] md:mb-5">
                Focus on understanding people, not just tasks, because management is about helping others perform well. Try to have one meaningful conversation with a team member today to understand what motivates them.
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                <Button
                  size="sm"
                  className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
                  onClick={() => markDone("card1")}
                  aria-label="Like it"
                >
                  <ThumbsUp className="size-4" />
                  <ThumbsUp className="size-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="rounded-lg bg-[#F0EDE8] text-[#78716C] hover:bg-black/8 hover:text-[#1C1917]"
                  onClick={() => markDone("card1")}
                  aria-label="Love it"
                >
                  <ThumbsDown className="size-4" />
                  <ThumbsDown className="size-4" />
                </Button>
              </div>
            </BriefCard>

            {/* Card 2: Industry knowledge */}
            <BriefCard
              id="cardIndustry"
              num={2}
              title="Skill development"
              done={doneSet.has("cardIndustry")}
              onMarkDone={() => markDone("cardIndustry")}
              onHeaderClick={() => toggleCard("cardIndustry")}
              doneHint={
                timeUntilMidnight ? (
                  <Badge
                    variant="secondary"
                    className="shrink-0 border border-[#86EFAC]/50 bg-[#F0FDF4] text-[11px] font-medium normal-case tracking-normal text-[#2D6A4F] hover:bg-[#F0FDF4]"
                  >
                    Next in {timeUntilMidnight}
                  </Badge>
                ) : null
              }
            >
              <p className="font-serif-home text-base leading-relaxed text-[#1C1917] mb-4 md:text-[17px] md:mb-5">
                AI copilots are becoming widely used in development teams to assist with coding, debugging, and documentation, helping engineers work faster and focus more on problem solving rather than repetitive tasks.
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                <Button
                  size="sm"
                  className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
                  onClick={() => markDone("cardIndustry")}
                  aria-label="Like it"
                >
                  <ThumbsUp className="size-4" />
                  <ThumbsUp className="size-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="rounded-lg bg-[#F0EDE8] text-[#78716C] hover:bg-black/8 hover:text-[#1C1917]"
                  onClick={() => markDone("cardIndustry")}
                  aria-label="Love it"
                >
                  <ThumbsDown className="size-4" />
                  <ThumbsDown className="size-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="rounded-lg bg-[#F0EDE8] text-[#78716C] hover:bg-black/8 hover:text-[#1C1917]"
                  onClick={() => markDone("cardIndustry")}
                >
                  Sent report to email
                </Button>
              </div>
            </BriefCard>

            {/* Card 3: Team pulse (zombie apocalypse question) — locked until answer + submit */}
            <BriefCard
              id="card0"
              num={3}
              title="Team pulse"
              done={doneSet.has("card0")}
              onMarkDone={() => markDone("card0")}
              onHeaderClick={() => toggleCard("card0")}
              locked={!feelingSubmitted}
            >
              <p className="font-serif-home text-base leading-relaxed text-[#1C1917] mb-4 md:text-[17px] md:mb-5">
                If your team had to survive a zombie apocalypse, would you:
              </p>
              {!feelingSubmitted && (
                <>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {FEELING_OPTIONS.map((opt) => (
                      <Button
                        key={opt.value}
                        size="sm"
                        variant={feelingRating === opt.value ? "default" : "secondary"}
                        className={cn(
                          "rounded-lg",
                          feelingRating === opt.value
                            ? "bg-[#2D6A4F] text-white hover:bg-[#2D6A4F]/90"
                            : "bg-[#F0EDE8] text-[#78716C] hover:bg-black/[0.08] hover:text-[#1C1917]"
                        )}
                        onClick={() => setFeelingRating(opt.value)}
                      >
                        {opt.label}
                      </Button>
                    ))}
                  </div>
                  <Button
                    size="sm"
                    className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F] mb-4"
                    onClick={() => setFeelingSubmitted(true)}
                    disabled={!feelingRating}
                  >
                    Submit
                  </Button>
                </>
              )}

              {feelingSubmitted ? (() => {
                const { chartData, teamTip, personalTip, userBarIndex, teamScore } = getTeamChartData(feelingRating);
                return (
                  <>
                    <div className="text-[11px] uppercase tracking-wider text-[#78716C] mb-2 font-medium">
                      Team score
                    </div>
                    <div className="flex items-center gap-2 mb-3 px-2 py-2 rounded-lg border border-black/[0.08] bg-[#F0EDE8]/50">
                      <span className="text-[13px] font-medium text-[#1C1917]">Average</span>
                      <Badge variant="secondary" className="shrink-0 border-0 text-[11px] font-semibold bg-[#2D6A4F]/15 text-[#2D6A4F]">
                        {teamScore != null ? `${teamScore}/10` : "—/10"}
                      </Badge>
                    </div>
                    <div className="text-[11px] uppercase tracking-wider text-[#78716C] mb-2 font-medium">
                      Team distribution
                    </div>
                        <div className="mb-4 h-[200px] w-full rounded-lg">
                          <ChartContainer config={TEAM_CHART_CONFIG} className="h-full w-full font-sans">
                            <BarChart data={chartData} margin={{ top: 16, right: 12, left: 12, bottom: 8 }}>
                              <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-black/[0.04]" />
                              <XAxis
                                dataKey="answer"
                                tickLine={false}
                                tickMargin={8}
                                axisLine={false}
                                tick={{ fontSize: 11 }}
                                tickFormatter={(value) => value}
                              />
                              <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                              <Bar
                                dataKey="count"
                                radius={[6, 6, 0, 0]}
                                activeIndex={userBarIndex >= 0 ? userBarIndex : undefined}
                                activeBar={({ ...props }) => (
                                  <Rectangle
                                    {...props}
                                    fillOpacity={0.9}
                                    stroke={props.payload?.fill}
                                    strokeWidth={2}
                                    strokeDasharray="4 2"
                                  />
                                )}
                              >
                                {chartData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                                <LabelList
                                  dataKey="percent"
                                  position="top"
                                  formatter={(value: number, _name: unknown, props: { payload?: { count?: number } }) =>
                                    props?.payload?.count != null && props.payload.count > 0 && value != null ? `${value}%` : ""
                                  }
                                  className="fill-[#1C1917] text-[11px] font-medium"
                                />
                              </Bar>
                            </BarChart>
                          </ChartContainer>
                        </div>
                        <div className="mb-3 rounded-lg border border-[#E7E5E4] bg-[#FAFAF9] px-3 py-2.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">Tip for the team</p>
                          <p className="text-[13px] leading-snug text-[#1C1917]">{teamTip}</p>
                        </div>
                        {personalTip && (
                          <div className="mb-4 rounded-lg border border-[#2D6A4F]/20 bg-[#D8F3DC]/20 px-3 py-2.5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2D6A4F] mb-1">Tip for you</p>
                            <p className="text-[13px] leading-snug text-[#1C1917]">{personalTip}</p>
                          </div>
                        )}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
                      onClick={() => markDone("card0")}
                    >
                      Noted
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="rounded-lg bg-[#F0EDE8] text-[#1C1917] hover:bg-black/8"
                      onClick={() => handleDiscussWithAgatha()}
                    >
                      Discuss with Agatha
                    </Button>
                  </div>
                  </>
                );
              })(              ) : (() => {
                const { teamScore } = getTeamChartData(null);
                return (
                <div className="relative rounded-xl overflow-hidden border border-black/[0.06]">
                  <div className="text-[11px] uppercase tracking-wider text-[#78716C] mb-2 font-medium">
                    Team score
                  </div>
                  <div className="flex items-center gap-2 mb-3 px-2 py-2 rounded-lg border border-black/[0.08] bg-[#F0EDE8]/50">
                    <span className="text-[13px] font-medium text-[#1C1917]">Average</span>
                    <Badge variant="secondary" className="shrink-0 border-0 text-[11px] font-semibold bg-[#2D6A4F]/15 text-[#2D6A4F]">
                      {teamScore != null ? `${teamScore}/10` : "—/10"}
                    </Badge>
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-[#78716C] mb-2 font-medium">
                    How your team answered
                  </div>
                  <div className="flex flex-col gap-1.5 mb-4">
                    {TEAM_MEMBERS.map((m) => (
                      <div
                        key={m.name}
                        className="flex items-center gap-2 py-1.5 px-2 rounded-lg border border-black/[0.08]"
                      >
                        <div className={cn("size-2 shrink-0 rounded-full", m.dot)} />
                        <span className="text-[13px] font-medium text-[#1C1917] flex-1 min-w-0 truncate">
                          {m.name}
                        </span>
                        <Badge
                          variant="secondary"
                          className={cn("shrink-0 border-0 text-[10px] font-medium", m.badgeClass)}
                        >
                          {m.answer}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center z-10 rounded-xl bg-[#FAFAF9]/90 backdrop-blur-md"
                    aria-hidden
                  >
                    <div className="flex size-12 items-center justify-center rounded-full bg-[#1C1917]/[0.06] mb-4">
                      <Lock className="size-6 text-[#78716C]" strokeWidth={1.8} />
                    </div>
                    <span className="text-[15px] font-medium text-[#1C1917] tracking-tight">
                      Locked
                    </span>
                    <span className="text-[13px] text-[#78716C] mt-1.5 text-center px-6 max-w-[260px] leading-snug">
                      Answer above and submit to see how your team answered
                    </span>
                  </div>
                </div>
                );
              })()}
            </BriefCard>

            {/* Card 4: Calendar (lean, Teams-style) */}
            <BriefCard
              id="card3"
              num={4}
              title="Today's meetings"
              done={doneSet.has("card3")}
              onMarkDone={() => markDone("card3")}
              onHeaderClick={() => toggleCard("card3")}
            >
              <div className="flex flex-col gap-1.5 mb-3 sm:mb-4">
                {[
                  { time: "09:00", title: "1:1 with Marcus Karlsson", highlight: true },
                  { time: "10:30", title: "Sprint planning — Engineering" },
                  { time: "12:00", title: "Budget review with Finance" },
                  { time: "14:00", title: "1:1 with Anna Lindqvist" },
                  { time: "15:30", title: "Q2 roadmap alignment" },
                  { time: "16:45", title: "Client check-in — Acme Corp" },
                ].map((e) => (
                  <div
                    key={e.time + e.title}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl py-2 pl-3 pr-3 min-h-0 sm:py-2.5 sm:pl-4 sm:pr-4",
                      e.highlight
                        ? "bg-[#EFF6FF]"
                        : "bg-[#F8FAFC] hover:bg-[#F1F5F9]"
                    )}
                  >
                    <span className="text-[11px] text-[#64748B] font-medium w-10 shrink-0">
                      {e.time}
                    </span>
                    <span className="text-[13px] font-medium text-[#1C1917] min-w-0 flex-1 truncate">
                      {e.title}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
                  onClick={() => markDone("card3")}
                >
                  I&apos;m prepared
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  className="rounded-lg bg-[#F0EDE8] text-[#1C1917] hover:bg-black/8"
                  onClick={handlePrepareWithAgatha}
                >
                  Prepare with Agatha
                </Button>
              </div>
            </BriefCard>

            {/* Card 5: Focus for the day */}
            <BriefCard
              id="card4"
              num={5}
              title="What is your focus for the day?"
              done={doneSet.has("card4")}
              onMarkDone={() => markDone("card4")}
              onHeaderClick={() => toggleCard("card4")}
            >
              <div className="mb-4">
                <Textarea
                  rows={2}
                  value={focusText}
                  onChange={(e) => setFocusText(e.target.value)}
                  placeholder="Type your focus here..."
                  className="min-h-0 w-full resize-none rounded-[10px] border-black/[0.08] bg-[#F0EDE8] px-3.5 py-3 text-sm focus-visible:border-[#2D6A4F] focus-visible:bg-white focus-visible:ring-[#2D6A4F]/30 placeholder:text-[#78716C]"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
                  onClick={() => markDone("card4")}
                >
                  I&apos;ll handle it myself
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  className="rounded-lg bg-[#F0EDE8] text-[#1C1917] hover:bg-black/8"
                  onClick={() => handleDiscussWithAgatha(focusText)}
                >
                  Discuss with Agatha
                </Button>
              </div>
            </BriefCard>
          </div>
        ) : (
          <Card
            className="flex flex-col items-center justify-center border-[#86EFAC] bg-[#FDFCFA] py-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-500 sm:py-16 md:px-10"
            role="status"
            aria-live="polite"
          >
            <CardContent className="flex flex-col items-center px-6 pt-0 sm:px-10">
              <div className="mb-4 text-4xl" aria-hidden>
                🌿
              </div>
              <CardTitle className="font-serif-home text-xl text-[#1C1917] md:text-2xl md:mb-2">
                You&apos;re ready for today.
              </CardTitle>
              <p className="mt-2 max-w-[360px] text-sm leading-relaxed text-[#78716C]">
                You&apos;ve reviewed your team, your calendar, and your
                priorities. Go lead well — Co-Pilot will check in with you this
                evening.
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}

function BriefCard({
  id,
  num,
  title,
  titleSubline,
  titleHint,
  done,
  onMarkDone,
  onHeaderClick,
  locked = false,
  doneHint,
  children,
}: {
  id: string;
  num: number;
  title: string;
  titleSubline?: string;
  titleHint?: React.ReactNode;
  done: boolean;
  onMarkDone: () => void;
  onHeaderClick: () => void;
  locked?: boolean;
  doneHint?: React.ReactNode;
  children: React.ReactNode;
}) {
  const canCollapse = done && !locked;
  const showBody = !done || locked;

  return (
    <Card
      id={id}
      className={cn(
        "gap-0 overflow-hidden rounded-2xl border py-0 shadow-none transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] animate-in slide-in-from-bottom-3 fade-in",
        done && !locked
          ? "bg-[#F0FDF4] border-[#86EFAC]"
          : "border-black/[0.08] bg-[#FDFCFA]"
      )}
      style={{
        animationDelay: `${(num - 1) * 0.07}s`,
      }}
    >
      <CardHeader className="p-0">
        <button
          type="button"
          onClick={canCollapse ? onHeaderClick : undefined}
          className={cn(
            "flex w-full items-center gap-3 border-0 bg-transparent px-4 text-left sm:gap-3.5 sm:px-6",
            canCollapse ? "cursor-pointer py-3.5 sm:px-5" : "pt-5 pb-0"
          )}
        >
          <div
            className={cn(
              "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors font-sans-home sm:size-[26px]",
              done && !locked ? "bg-[#2D6A4F] text-white" : "bg-[#F0EDE8] text-[#78716C]"
            )}
          >
            {num}
          </div>
          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <CardTitle
              className={cn(
                "flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest leading-none transition-colors",
                done && !locked ? "line-through text-[#78716C]" : "text-[#78716C]"
              )}
            >
              <span className="min-w-0 truncate">{title}</span>
              {titleHint}
            </CardTitle>
            {titleSubline && (
              <span className={cn(
                "text-[13px] font-medium leading-snug text-[#1C1917]",
                done && !locked && "line-through text-[#78716C]"
              )}>
                {titleSubline}
              </span>
            )}
          </div>
          {done && !locked && doneHint && (
            <div className="flex flex-1 items-center justify-center min-w-0">
              {doneHint}
            </div>
          )}
          {done && !locked && (
            <div className="flex items-center gap-1.5 shrink-0 text-[11px] font-medium text-[#2D6A4F]">
              <Check className="size-3.5" />
              Done
            </div>
          )}
        </button>
      </CardHeader>
      {showBody && (
        <CardContent className="px-4 pt-4 pb-5 sm:px-6 sm:pb-6">
          {children}
        </CardContent>
      )}
    </Card>
  );
}

export default HomepageWithChat;
