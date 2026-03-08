"use client";

import { useState } from "react";
import { ThumbsUp, ThumbsDown, ChevronRight, Info } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { BLOCK_TYPES } from "@/lib/block-types";
import { cn } from "@/lib/utils";

const MOCK_EMAILS = [
  {
    id: "1",
    from: "Marcus Karlsson",
    fromEmail: "marcus.karlsson@company.com",
    subject: "Sprint planning agenda – action items",
    time: "09:42",
    line1: "Hi, please find the action items from yesterday's sprint planning attached.",
    line2: "Can you review the timeline for the API migration and confirm by EOD?",
  },
  {
    id: "2",
    from: "Finance Team",
    fromEmail: "finance@company.com",
    subject: "Q2 budget approval – your sign-off required",
    time: "08:15",
    line1: "The Q2 budget summary is ready for your approval.",
    line2: "Please sign off in the portal by Friday 17:00 to avoid delays.",
  },
  {
    id: "3",
    from: "Anna Lindqvist",
    fromEmail: "anna.lindqvist@company.com",
    subject: "1:1 notes and follow-ups",
    time: "Yesterday",
    line1: "Thanks for our 1:1. Here are the follow-ups we agreed on.",
    line2: "I'll send the design specs by Wednesday. Let me know if you need anything else.",
  },
  {
    id: "4",
    from: "IT Support",
    fromEmail: "support@company.com",
    subject: "Your password will expire in 7 days",
    time: "Yesterday",
    line1: "This is a reminder that your network password will expire in 7 days.",
    line2: "Please update it via the self-service portal to avoid being locked out.",
  },
];

type BlockDemoModalProps = {
  open: boolean;
  onClose: () => void;
};

export function BlockDemoModal({ open, onClose }: BlockDemoModalProps) {
  const [anonymousFeedbackMessage, setAnonymousFeedbackMessage] = useState("");
  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}
    >
      {open && (
      <DialogContent
        className="w-full max-w-[calc(100%-2rem)] sm:max-w-[900px] max-h-[85vh] flex flex-col overflow-hidden !z-[100] p-0 gap-0 bg-[#F5F2ED]"
        overlayClassName="!z-[100]"
      >
        <DialogHeader className="px-6 pt-6 pb-2 bg-[#F5F2ED] shrink-0 flex flex-row items-center gap-2">
          <DialogTitle>Block examples</DialogTitle>
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  className="inline-flex size-8 shrink-0 cursor-default items-center justify-center rounded-full p-0 text-[#78716C] hover:text-[#1C1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]/30 focus-visible:ring-offset-1 [&_svg]:size-4"
                  aria-label="Information about block examples"
                >
                  <Info className="shrink-0" strokeWidth={2.25} />
                </button>
              </TooltipTrigger>
              <TooltipContent
                side="bottom"
                sideOffset={6}
                className="z-[110] max-w-[280px] text-center"
              >
                System intelligently orchestrates different blocks as needed
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </DialogHeader>
        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8 bg-[#F5F2ED]">
          <div className="flex flex-col gap-3 sm:gap-4 w-full max-w-[780px] mx-auto font-sans-home text-sm text-[#1C1917]">
            {BLOCK_TYPES.map((block, index) => (
              <Card
                key={block.id}
                className={cn(
                  "flex flex-col text-card-foreground gap-0 overflow-hidden rounded-2xl border py-0 shadow-none",
                  "transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
                  "animate-in slide-in-from-bottom-3 fade-in",
                  "border-black/[0.08] bg-[#FDFCFA]"
                )}
                style={{ animationDelay: `${index * 0.07}s` }}
              >
                <CardHeader className="p-0">
                  <div className="flex w-full items-center gap-3 border-0 bg-transparent px-4 text-left sm:gap-3.5 sm:px-6 pt-5 pb-0">
                    <div
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold font-sans-home sm:size-[26px]",
                        "bg-[#F0EDE8] text-[#78716C]"
                      )}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <CardTitle className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest leading-none text-[#78716C]">
                        <span className="min-w-0 truncate">{block.title}</span>
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="px-4 pt-4 pb-5 sm:px-6 sm:pb-6">
                  <p className="font-serif-home text-base leading-relaxed text-[#1C1917] mb-4 md:text-[17px] md:mb-5">
                    {block.description}
                  </p>
                  {block.id === "one-on-one-update" ? (
                    <div className="flex flex-wrap gap-2 sm:gap-2.5">
                      <Button
                        size="sm"
                        className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
                      >
                        I&apos;m prepared
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="rounded-lg bg-[#F0EDE8] text-[#1C1917] hover:bg-black/8"
                      >
                        Prepare with Agatha
                      </Button>
                    </div>
                  ) : block.id === "team-birthday" ? (
                    <div className="flex flex-wrap gap-2 sm:gap-2.5">
                      <Button
                        size="sm"
                        className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
                      >
                        I&apos;m good
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="rounded-lg bg-[#F0EDE8] text-[#1C1917] hover:bg-black/8"
                      >
                        Wish her
                      </Button>
                    </div>
                  ) : block.id === "anonymous-feedback" ? (
                    <>
                      <div className="mb-4">
                        <Textarea
                          rows={3}
                          value={anonymousFeedbackMessage}
                          onChange={(e) => setAnonymousFeedbackMessage(e.target.value)}
                          placeholder="Type your message here..."
                          className="min-h-0 w-full resize-none rounded-[10px] border-black/[0.08] bg-[#F0EDE8] px-3.5 py-3 text-sm focus-visible:border-[#2D6A4F] focus-visible:bg-white focus-visible:ring-[#2D6A4F]/30 placeholder:text-[#78716C]"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2 sm:gap-2.5">
                        <Button
                          size="sm"
                          className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
                        >
                          Send here
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="rounded-lg bg-[#F0EDE8] text-[#1C1917] hover:bg-black/8"
                        >
                          I&apos;m good
                        </Button>
                      </div>
                    </>
                  ) : block.id === "email-summary" ? (
                    <>
                      <div className="space-y-0 rounded-lg border border-black/[0.08] bg-[#FAFAF9] overflow-hidden mb-4">
                        {MOCK_EMAILS.map((email) => (
                          <Collapsible key={email.id} className="group">
                            <CollapsibleTrigger className="flex w-full items-start gap-2 rounded-none border-b border-black/[0.06] px-3 py-2.5 text-left hover:bg-[#F1F5F9] last:border-b-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D6A4F]/30 focus-visible:ring-inset">
                              <ChevronRight className="size-4 shrink-0 mt-0.5 text-[#78716C] transition-transform group-data-[state=open]:rotate-90" />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-medium text-[#1C1917] text-sm truncate">
                                    {email.from}
                                  </span>
                                  <span className="text-[11px] text-[#78716C] shrink-0">
                                    {email.time}
                                  </span>
                                </div>
                                <div className="text-[13px] text-[#1C1917] truncate mt-0.5">
                                  {email.subject}
                                </div>
                              </div>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              <div className="px-3 pb-3 pt-0 pl-9 text-[13px] leading-relaxed text-[#1C1917] border-b border-black/[0.06] bg-[#F8FAFC] last:border-b-0">
                                <p className="line-clamp-2">{email.line1}</p>
                                <p className="line-clamp-2 mt-1">{email.line2}</p>
                              </div>
                            </CollapsibleContent>
                          </Collapsible>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
                        >
                          I&apos;m done
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="rounded-lg bg-[#F0EDE8] text-[#1C1917] hover:bg-black/8"
                        >
                          Prepare with Agatha
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-wrap gap-2 sm:gap-2.5">
                      <Button
                        size="sm"
                        className="rounded-lg bg-[#2D6A4F] text-white hover:opacity-90 hover:bg-[#2D6A4F]"
                        aria-label="Like it"
                      >
                        <ThumbsUp className="size-4" />
                        <ThumbsUp className="size-4" />
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="rounded-lg bg-[#F0EDE8] text-[#78716C] hover:bg-black/8 hover:text-[#1C1917]"
                        aria-label="Love it"
                      >
                        <ThumbsDown className="size-4" />
                        <ThumbsDown className="size-4" />
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </DialogContent>
      )}
    </Dialog>
  );
}
