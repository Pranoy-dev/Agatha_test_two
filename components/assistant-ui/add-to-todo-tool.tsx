"use client";

import { useEffect, useRef } from "react";
import { makeAssistantToolUI } from "@assistant-ui/react";
import { ListTodoIcon } from "lucide-react";
import { useTodoStore } from "@/lib/todo-store";
import { useTodoPanelStore } from "@/lib/todo-panel-store";

type AddToTodoArgs = { items: string[] };
type AddToTodoResult = { added: string[] };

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
  const syncedRef = useRef(false);
  const addItems = useTodoStore((s) => s.addItems);
  const openTodoPanel = useTodoPanelStore((s) => s.open);
  const closeTodoPanel = useTodoPanelStore((s) => s.close);

  const added =
    result?.added ??
    (args?.items && args.items.length > 0 ? args.items : undefined);
  const isComplete = status?.type === "complete" || result !== undefined;

  useEffect(() => {
    if (!added?.length || syncedRef.current || !isComplete) return;
    syncedRef.current = true;
    addItems(added);
    openTodoPanel();
    const t = setTimeout(closeTodoPanel, 4000);
    return () => clearTimeout(t);
  }, [added, isComplete, addItems, openTodoPanel, closeTodoPanel]);

  if (!added?.length) {
    return (
      <div className="aui-add-to-todo my-2 flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3">
        <ListTodoIcon className="size-4 shrink-0 text-muted-foreground" />
        <span className="text-muted-foreground text-sm">
          {isComplete ? "No items to add" : "Adding to your list…"}
        </span>
      </div>
    );
  }

  return (
    <div
      className="aui-add-to-todo my-2 flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3"
      data-slot="add-to-todo-tool"
    >
      <ListTodoIcon className="size-4 shrink-0 text-muted-foreground" />
      <span className="text-muted-foreground text-sm">
        Added to your list: {added.join(", ")}
      </span>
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
