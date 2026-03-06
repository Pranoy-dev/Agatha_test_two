"use client";

import { useCallback } from "react";
import { makeAssistantToolUI, useAui } from "@assistant-ui/react";
import { cn } from "@/lib/utils";

type Meeting = {
  id: string;
  title: string;
  time: string;
  participants: string;
  summary: string;
};

type ShowMeetingsArgs = Record<string, never>;
type ShowMeetingsResult = Meeting[];

function parseMeetings(
  result?: ShowMeetingsResult,
  argsText?: string
): Meeting[] {
  if (Array.isArray(result) && result.length > 0) return result;
  if (typeof argsText === "string" && argsText.trim()) {
    try {
      const parsed = JSON.parse(argsText);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      // ignore
    }
  }
  return [];
}

function MeetingsToolRender({
  result,
  argsText,
  status,
}: {
  result?: ShowMeetingsResult;
  argsText?: string;
  status?: { type: string };
}) {
  const aui = useAui();
  const meetings = parseMeetings(result, argsText);
  const isComplete = status?.type === "complete" || (Array.isArray(result) && result.length > 0);

  const handleSelect = useCallback(
    (meeting: Meeting) => {
      aui.thread().append({
        role: "user",
        content: [{ type: "text", text: `I want to prepare for: ${meeting.title} (id: ${meeting.id})` }],
      });
    },
    [aui]
  );

  if (meetings.length === 0) {
    return (
      <div className="aui-meetings-tool my-2 flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3">
        <span className="text-muted-foreground text-sm">
          {isComplete ? "No meetings" : "Loading meetings…"}
        </span>
      </div>
    );
  }

  return (
    <section
      className="aui-meetings-tool my-3 space-y-2 rounded-xl border border-border bg-card px-4 py-3 text-sm"
      aria-label="Upcoming meetings – pick one to prepare for"
      data-slot="meetings-tool"
    >
      <p className="text-xs font-medium text-muted-foreground mb-2">
        Choose one meeting to prepare for:
      </p>
      <div className="grid gap-2 @md:grid-cols-2">
        {meetings.map((meeting) => (
          <button
            key={meeting.id}
            type="button"
            onClick={() => handleSelect(meeting)}
            className={cn(
              "flex flex-col items-start rounded-lg border border-border bg-background px-3 py-2.5 text-left transition-colors hover:border-primary/70 hover:bg-muted"
            )}
          >
            <p className="line-clamp-2 text-xs font-semibold text-foreground">
              {meeting.title}
            </p>
            <p className="mt-0.5 text-[0.7rem] text-muted-foreground">
              {meeting.time}
            </p>
            {meeting.summary && (
              <p className="mt-0.5 line-clamp-2 text-[0.7rem] text-muted-foreground">
                {meeting.summary}
              </p>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}

export const MeetingsToolUI = makeAssistantToolUI<
  ShowMeetingsArgs,
  ShowMeetingsResult
>({
  toolName: "show_meetings",
  render: (props) => (
    <MeetingsToolRender
      result={(props as { result?: ShowMeetingsResult }).result}
      argsText={(props as { argsText?: string }).argsText}
      status={(props as { status?: { type: string } }).status}
    />
  ),
});
