"use client";

import { useState } from "react";
import { makeAssistantToolUI } from "@assistant-ui/react";
import { CheckIcon, ListTodoIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ChecklistArgs = { title: string; items: string[] };
type ChecklistResult = { title: string; items: string[] };

function parseChecklistData(
  result?: ChecklistResult,
  args?: Partial<ChecklistArgs>,
  argsText?: string
): Partial<ChecklistArgs> | undefined {
  if (result) return result;
  if (args?.title !== undefined || (args?.items && args.items.length > 0))
    return args;
  if (typeof argsText === "string" && argsText.trim()) {
    try {
      const parsed = JSON.parse(argsText) as Partial<ChecklistArgs>;
      if (parsed && (parsed.title !== undefined || Array.isArray(parsed.items)))
        return parsed;
    } catch {
      // ignore
    }
  }
  return undefined;
}

function ChecklistRender({
  args,
  result,
  argsText,
  status,
}: {
  args?: Partial<ChecklistArgs>;
  result?: ChecklistResult;
  argsText?: string;
  status?: { type: string };
}) {
  const data = parseChecklistData(result, args, argsText);
  const title = data?.title ?? "Checklist";
  const items = Array.isArray(data?.items) ? data.items : [];
  const isComplete = status?.type === "complete" || result !== undefined;

  if (items.length === 0) {
    return (
      <div className="aui-checklist-tool my-2 flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3">
        <ListTodoIcon className="size-4 shrink-0 text-muted-foreground" />
        <span className="text-muted-foreground text-sm">
          {isComplete ? "Empty checklist" : "Loading checklist…"}
        </span>
      </div>
    );
  }

  return (
    <div
      className="aui-checklist-tool my-2 w-full max-w-md rounded-xl border border-border bg-card shadow-sm"
      data-slot="checklist-tool"
    >
      <div className="border-b border-border px-4 py-3">
        <h3 className="font-semibold text-foreground text-sm">{title}</h3>
      </div>
      <ul className="divide-y divide-border">
        {items.map((label, i) => (
          <ChecklistItem key={i} label={label} />
        ))}
      </ul>
    </div>
  );
}

function ChecklistItem({ label }: { label: string }) {
  const [checked, setChecked] = useState(false);
  return (
    <li
      role="button"
      tabIndex={0}
      onClick={() => setChecked((c) => !c)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setChecked((c) => !c);
        }
      }}
      className="group flex min-h-10 cursor-pointer items-center gap-3 px-4 py-2 transition-colors hover:bg-muted/50"
      aria-checked={checked}
    >
      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded border-2 transition-colors",
          checked
            ? "border-primary bg-primary text-primary-foreground"
            : "border-primary/50 group-hover:border-primary"
        )}
        aria-hidden
      >
        {checked ? <CheckIcon className="size-3" /> : null}
      </span>
      <span
        className={cn(
          "text-foreground text-sm",
          checked && "text-muted-foreground line-through"
        )}
      >
        {label}
      </span>
    </li>
  );
}

export const ChecklistToolUI = makeAssistantToolUI<ChecklistArgs, ChecklistResult>({
  toolName: "create_checklist",
  render: (props) => (
    <ChecklistRender
      args={(props as { args?: Partial<ChecklistArgs> }).args}
      result={(props as { result?: ChecklistResult }).result}
      argsText={(props as { argsText?: string }).argsText}
      status={(props as { status?: { type: string } }).status}
    />
  ),
});
