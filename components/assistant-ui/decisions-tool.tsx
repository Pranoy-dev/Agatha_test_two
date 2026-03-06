"use client";

import { useCallback } from "react";
import { makeAssistantToolUI } from "@assistant-ui/react";
import { useAui } from "@assistant-ui/react";
import { cn } from "@/lib/utils";

type DecisionCategory = { id: string; label: string };

type ShowDecisionCategoriesArgs = Record<string, never>;
type ShowDecisionCategoriesResult = DecisionCategory[];

const DEFAULT_CATEGORIES: DecisionCategory[] = [
  { id: "people", label: "People" },
  { id: "other", label: "Other" },
];

function parseCategories(
  result?: ShowDecisionCategoriesResult,
  argsText?: string
): DecisionCategory[] {
  if (Array.isArray(result) && result.length > 0) return result;
  if (typeof argsText === "string" && argsText.trim()) {
    try {
      const parsed = JSON.parse(argsText);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      // ignore
    }
  }
  return DEFAULT_CATEGORIES;
}

function DecisionsToolRender({
  result,
  argsText,
  status,
}: {
  result?: ShowDecisionCategoriesResult;
  argsText?: string;
  status?: { type: string };
}) {
  const aui = useAui();
  const categories = parseCategories(result, argsText);
  const isComplete =
    status?.type === "complete" ||
    (Array.isArray(result) && result.length > 0);

  const handleSelect = useCallback(
    (label: string) => {
      aui.thread().append({
        role: "user",
        content: [{ type: "text", text: label }],
      });
    },
    [aui]
  );

  if (categories.length === 0) {
    return (
      <div className="aui-decisions-tool my-2 flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3">
        <span className="text-muted-foreground text-sm">
          {isComplete ? "No options" : "Loading…"}
        </span>
      </div>
    );
  }

  return (
    <div
      className="aui-decisions-tool my-3 grid w-full max-w-md grid-cols-2 gap-2"
      data-slot="decisions-tool"
    >
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => handleSelect(cat.label)}
          className={cn(
            "flex h-auto min-h-12 items-center justify-center rounded-2xl border border-border px-4 py-3 text-sm font-medium transition-colors hover:border-primary/70 hover:bg-muted"
          )}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

export const DecisionsToolUI = makeAssistantToolUI<
  ShowDecisionCategoriesArgs,
  ShowDecisionCategoriesResult
>({
  toolName: "show_decision_categories",
  render: (props) => (
    <DecisionsToolRender
      result={(props as { result?: ShowDecisionCategoriesResult }).result}
      argsText={(props as { argsText?: string }).argsText}
      status={(props as { status?: { type: string } }).status}
    />
  ),
});
