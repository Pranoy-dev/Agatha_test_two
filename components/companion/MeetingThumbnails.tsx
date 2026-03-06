"use client";

import { mockMeetings } from "@/components/companion/mockMeetings";
import { cn } from "@/lib/utils";

type Props = {
  onSelect?: (id: string) => void;
};

export function MeetingThumbnails({ onSelect }: Props) {
  return (
    <section
      className="aui-meeting-thumbnails my-3 space-y-2 rounded-xl border border-border bg-card px-4 py-3 text-sm"
      aria-label="Upcoming meetings (mocked from Outlook)"
    >
      <p className="text-xs font-medium text-muted-foreground">
        Pulled from Outlook (mock data):
      </p>
      <div className="mt-1 grid gap-2 @md:grid-cols-3">
        {mockMeetings.map((meeting, index) => (
          <button
            key={meeting.id}
            type="button"
            onClick={() => onSelect?.(meeting.id)}
            className={cn(
              "flex h-full flex-col items-start justify-start rounded-lg border border-border bg-background px-3 py-2 text-left transition-colors hover:border-primary/70 hover:bg-muted"
            )}
          >
            <span className="mb-0.5 text-[0.7rem] font-medium text-muted-foreground">
              {index + 1}.
            </span>
            <p className="line-clamp-2 text-xs font-semibold text-foreground">
              {meeting.title}
            </p>
            <p className="mt-0.5 text-[0.7rem] text-muted-foreground">
              {meeting.time}
            </p>
            <p className="mt-0.5 line-clamp-2 text-[0.7rem] text-muted-foreground">
              {meeting.summary}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}

