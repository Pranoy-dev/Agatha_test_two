"use client";

import { useCallback } from "react";
import { makeAssistantToolUI, useAui } from "@assistant-ui/react";
import { ListTodoIcon } from "lucide-react";
import { useTodoStore } from "@/lib/todo-store";
import { Button } from "@/components/ui/button";

type AddToTodoArgs = { items: string[] };
type AddToTodoResult = { added: string[] };

function getItems(
  result?: AddToTodoResult,
  args?: Partial<AddToTodoArgs>,
  argsText?: string
): string[] {
  if (Array.isArray(result?.added) && result.added.length > 0) return result.added;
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

function AddToTodoRender({
  result,
  status,
  args,
  argsText,
}: {
  result?: AddToTodoResult;
  status?: { type: string };
  args?: Partial<AddToTodoArgs>;
  argsText?: string;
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
      <div className="aui-add-to-todo my-2 flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3">
        <ListTodoIcon className="size-4 shrink-0 text-muted-foreground" />
        <span className="text-muted-foreground text-sm">Loading…</span>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="aui-add-to-todo my-2 flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3">
        <ListTodoIcon className="size-4 shrink-0 text-muted-foreground" />
        <span className="text-muted-foreground text-sm">No items to add</span>
      </div>
    );
  }

  return (
    <div
      className="aui-add-to-todo my-3 rounded-xl border border-border bg-card px-4 py-3 text-sm"
      data-slot="add-to-todo-tool"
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

export const AddToTodoToolUI = makeAssistantToolUI<AddToTodoArgs, AddToTodoResult>({
  toolName: "add_to_todo",
  render: (props) => (
    <AddToTodoRender
      result={(props as { result?: AddToTodoResult }).result}
      status={(props as { status?: { type: string } }).status}
      args={(props as { args?: Partial<AddToTodoArgs> }).args}
      argsText={(props as { argsText?: string }).argsText}
    />
  ),
});
