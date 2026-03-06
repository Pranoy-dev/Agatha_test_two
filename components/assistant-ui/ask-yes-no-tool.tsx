"use client";

import { useCallback } from "react";
import { makeAssistantToolUI, useAui } from "@assistant-ui/react";
import { Button } from "@/components/ui/button";

type AskYesNoArgs = { prompt: string };
type AskYesNoResult = { prompt: string };

function getPrompt(
  result?: AskYesNoResult,
  args?: Partial<AskYesNoArgs>,
  argsText?: string
): string | null {
  if (result?.prompt) return result.prompt;
  if (args?.prompt) return args.prompt;
  if (typeof argsText === "string" && argsText.trim()) {
    try {
      const parsed = JSON.parse(argsText);
      if (typeof parsed.prompt === "string") return parsed.prompt;
    } catch {
      // ignore
    }
  }
  return null;
}

function AskYesNoRender({
  result,
  args,
  argsText,
  status,
}: {
  result?: AskYesNoResult;
  args?: Partial<AskYesNoArgs>;
  argsText?: string;
  status?: { type: string };
}) {
  const aui = useAui();
  const prompt = getPrompt(result, args, argsText);
  const isComplete = status?.type === "complete" || result !== undefined;

  const handleYes = useCallback(() => {
    aui.thread().append({
      role: "user",
      content: [{ type: "text", text: "Yes" }],
    });
  }, [aui]);

  const handleNo = useCallback(() => {
    aui.thread().append({
      role: "user",
      content: [{ type: "text", text: "No" }],
    });
  }, [aui]);

  if (!prompt && !isComplete) {
    return (
      <div className="aui-ask-yes-no my-2 flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3">
        <span className="text-muted-foreground text-sm">Loading…</span>
      </div>
    );
  }

  if (!prompt) {
    return null;
  }

  return (
    <div
      className="aui-ask-yes-no my-3 rounded-xl border border-border bg-card px-4 py-3 text-sm"
      data-slot="ask-yes-no-tool"
    >
      <p className="text-foreground mb-3">{prompt}</p>
      <div className="flex gap-2">
        <Button size="sm" onClick={handleYes} className="rounded-lg">
          Yes
        </Button>
        <Button size="sm" variant="secondary" onClick={handleNo} className="rounded-lg">
          No
        </Button>
      </div>
    </div>
  );
}

export const AskYesNoToolUI = makeAssistantToolUI<AskYesNoArgs, AskYesNoResult>({
  toolName: "ask_yes_no",
  render: (props) => (
    <AskYesNoRender
      result={(props as { result?: AskYesNoResult }).result}
      args={(props as { args?: Partial<AskYesNoArgs> }).args}
      argsText={(props as { argsText?: string }).argsText}
      status={(props as { status?: { type: string } }).status}
    />
  ),
});
