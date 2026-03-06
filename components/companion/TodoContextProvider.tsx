"use client";

import { useEffect } from "react";
import { useAui } from "@assistant-ui/react";
import { useTodoStore, type TodoItem } from "@/lib/todo-store";

function formatTodoList(items: TodoItem[]): string {
  if (items.length === 0) {
    return "User's current todo list: (empty).";
  }
  const pending = items.filter((i) => !i.done).map((i) => i.label);
  const done = items.filter((i) => i.done).map((i) => i.label);
  const parts: string[] = [];
  if (pending.length > 0) {
    parts.push(`Pending: ${pending.join("; ")}`);
  }
  if (done.length > 0) {
    parts.push(`Done: ${done.join("; ")}`);
  }
  return `User's current todo list: ${parts.join(". ")}`;
}

export function TodoContextProvider() {
  const aui = useAui();
  const items = useTodoStore((s) => s.items);

  useEffect(() => {
    useTodoStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    const system = formatTodoList(items);
    return aui.modelContext().register({
      getModelContext: () => ({ system }),
    });
  }, [aui, items]);

  return null;
}
