"use client";

import { useEffect, useState } from "react";
import { MessageSquareIcon, PlusIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAui, useAuiState } from "@assistant-ui/react";
import { useChatListStore, type ChatListEntry } from "@/lib/chat-list-store";
import { Button } from "@/components/ui/button";

function useFirstUserMessageTitle(): string {
  const messages = useAuiState((s) => s.thread.messages) ?? [];
  for (const m of messages) {
    if (m.role !== "user") continue;
    const parts = "parts" in m ? (m as unknown as { parts: { type: string; text?: string }[] }).parts : [];
    const textPart = parts?.find((p) => p.type === "text");
    if (textPart && "text" in textPart && typeof textPart.text === "string") {
      return textPart.text.slice(0, 80) || "Chat";
    }
  }
  return "Chat";
}

export function ChatMenu() {
  const [open, setOpen] = useState(false);
  const aui = useAui();
  const entries = useChatListStore((s) => s.entries);
  const addEntry = useChatListStore((s) => s.addEntry);
  const firstMessageTitle = useFirstUserMessageTitle();

  useEffect(() => {
    useChatListStore.persist.rehydrate();
  }, []);

  const handleNewChat = () => {
    const thread = aui.thread();
    const state = thread.getState();
    if (state.messages.length > 0) {
      addEntry(firstMessageTitle);
    }
    thread.reset();
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <aside className="flex flex-row md:shrink-0" aria-label="Chat menu">
        <Tooltip>
          <TooltipTrigger asChild>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="flex h-full min-w-12 flex-shrink-0 items-center justify-center rounded-r-md border-r border-border bg-sidebar text-sidebar-foreground transition-colors duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:scale-[0.98]"
                aria-label={open ? "Close chat menu" : "Open chat menu"}
                aria-expanded={open}
              >
                <MessageSquareIcon className="size-5" />
              </Button>
            </SheetTrigger>
          </TooltipTrigger>
          <TooltipContent side="right">Chats</TooltipContent>
        </Tooltip>
      </aside>
      <SheetContent
        side="left"
        className="flex w-64 flex-col gap-0 p-0 sm:max-w-[16rem]"
        showCloseButton={true}
      >
        <SheetHeader className="flex flex-row items-center justify-between gap-2 border-b border-border px-4 py-3">
          <SheetTitle className="text-sm font-semibold">Chats</SheetTitle>
        </SheetHeader>
        <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start gap-2 transition-colors duration-150"
            onClick={handleNewChat}
          >
            <PlusIcon className="size-4" />
            New chat
          </Button>
          {entries.length === 0 ? (
            <p className="px-2 py-4 text-center text-muted-foreground text-xs">
              No previous chats
            </p>
          ) : (
            <ul className="space-y-0.5">
              {entries.map((entry) => (
                <ChatMenuItem key={entry.id} entry={entry} onSelect={() => setOpen(false)} />
              ))}
            </ul>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

function ChatMenuItem({ entry, onSelect }: { entry: ChatListEntry; onSelect: () => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        className="w-full truncate rounded-md px-3 py-2 text-left text-sm transition-colors duration-150 hover:bg-muted"
        title={entry.title}
      >
        {entry.title}
      </button>
    </li>
  );
}
