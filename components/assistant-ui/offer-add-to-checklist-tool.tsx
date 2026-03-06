"use client";

import { useCallback } from "react";
import { makeAssistantToolUI, useAui } from "@assistant-ui/react";
import { ListTodoIcon } from "lucide-react";
import { useTodoStore } from "@/lib/todo-store";
import { Button } from "@/components/ui/button";

type OfferAddToChecklistArgs = { items: string[] };
type OfferAddToChecklistResult = { items: string[] };

function getItems(
  result?: OfferAddToChecklistResult,
  args?: Partial<OfferAddToChecklistArgs>,
  argsText?: string
): string[] {
  if (Array.isArray(result?.items) && result.items.length > 0) return result.items;
  if (Array.isArray(args?.items) && args.items.length > 0) return args.items;
  if (typeof argsText === "string" && argsText.trim()) {
    try {
      const parsed = JSON.parse(argsText);
      if (Array.isArray(parsed.items)) return parsed.items;
    } catch {
      // ignore
    }
  }
  return [];
}

function OfferAddToChecklistRender({
  result,
  args,
  argsText,
  status,
}: {
  result?: OfferAddToChecklistResult;
  args?: Partial<OfferAddToChecklistArgs>;
  argsText?: string;
  status?: { type: string };
}) {
  const aui = useAui();
  const addItems = useTodoStore((s) => s.addItems);
  const items = getItems(result, args, argsText);
  const isComplete = status?.type === "complete" || result !== undefined;

  const handleAdd = useCallback(() => {
    if (items.length > 0) {
      addItems(items);
      aui.thread().append({
        role: "user",
        content: [{ type: "text", text: "Yes, add to my checklist." }],
      });
    }
  }, [aui, addItems, items]);

  const handleNoThanks = useCallback(() => {
    aui.thread().append({
      role: "user",
      content: [{ type: "text", text: "No thanks." }],
    });
  }, [aui]);

  if (items.length === 0 && !isComplete) {
    return (
      <div className="aui-offer-add-to-checklist my-2 flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3">
        <ListTodoIcon className="size-4 shrink-0 text-muted-foreground" />
        <span className="text-muted-foreground text-sm">Loading…</span>
      </div>
    );
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      className="aui-offer-add-to-checklist my-3 rounded-xl border border-border bg-card px-4 py-3 text-sm"
      data-slot="offer-add-to-checklist-tool"
    >
      <div className="flex items-center gap-2 mb-2">
        <ListTodoIcon className="size-4 shrink-0 text-muted-foreground" />
        <p className="text-foreground font-medium">Should I add these to your checklist?</p>
      </div>
      <ul className="list-disc list-inside text-muted-foreground text-xs mb-3">
        {items.map((label, i) => (
          <li key={i}>{label}</li>
        ))}
      </ul>
      <div className="flex gap-2">
        <Button size="sm" onClick={handleAdd} className="rounded-lg">
          Add to checklist
        </Button>
        <Button size="sm" variant="secondary" onClick={handleNoThanks} className="rounded-lg">
          No thanks
        </Button>
      </div>
    </div>
  );
}

export const OfferAddToChecklistToolUI = makeAssistantToolUI<
  OfferAddToChecklistArgs,
  OfferAddToChecklistResult
>({
  toolName: "offer_add_to_checklist",
  render: (props) => (
    <OfferAddToChecklistRender
      result={(props as { result?: OfferAddToChecklistResult }).result}
      args={(props as { args?: Partial<OfferAddToChecklistArgs> }).args}
      argsText={(props as { argsText?: string }).argsText}
      status={(props as { status?: { type: string } }).status}
    />
  ),
});
