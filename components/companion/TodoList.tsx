"use client";

import { useEffect, useMemo } from "react";
import { CheckIcon, ListTodoIcon, Trash2Icon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTodoStore, type TodoItem } from "@/lib/todo-store";
import { Button } from "@/components/ui/button";

function formatSectionDate(ts: number): string {
  const d = new Date(ts);
  const today = new Date();
  const isToday =
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear();
  if (isToday) return "Today";
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday =
    d.getDate() === yesterday.getDate() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getFullYear() === yesterday.getFullYear();
  if (isYesterday) return "Yesterday";
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

function groupItemsByDate(items: TodoItem[]): { section: string; items: TodoItem[] }[] {
  const map = new Map<string, TodoItem[]>();
  for (const item of items) {
    const key = formatSectionDate(item.createdAt);
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(item);
  }
  const order = ["Today", "Yesterday"];
  const sections: { section: string; items: TodoItem[] }[] = [];
  for (const key of order) {
    if (map.has(key)) {
      sections.push({ section: key, items: map.get(key)! });
      map.delete(key);
    }
  }
  const rest = Array.from(map.entries())
    .sort((a, b) => {
      const aTs = Math.min(...a[1].map((i) => i.createdAt));
      const bTs = Math.min(...b[1].map((i) => i.createdAt));
      return bTs - aTs;
    })
    .map(([section, items]) => ({ section, items }));
  return [...sections, ...rest];
}

function TodoItemRow({
  item,
  showDate,
}: {
  item: TodoItem;
  showDate?: boolean;
}) {
  const toggle = useTodoStore((s) => s.toggle);
  const remove = useTodoStore((s) => s.remove);
  const dateLabel = showDate ? formatSectionDate(item.createdAt) : null;

  return (
    <li className="group flex min-h-12 items-center gap-3 border-b border-border px-0 py-2.5 last:border-b-0">
      <button
        type="button"
        onClick={() => toggle(item.id)}
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded border-2 transition-colors",
          item.done
            ? "border-primary bg-primary text-primary-foreground"
            : "border-input hover:border-primary/70"
        )}
        aria-label={item.done ? "Mark incomplete" : "Mark done"}
      >
        {item.done ? <CheckIcon className="size-3" /> : null}
      </button>
      <span
        className={cn(
          "min-w-0 flex-1 text-sm leading-snug",
          item.done ? "text-muted-foreground line-through" : "text-foreground"
        )}
      >
        {item.label}
      </span>
      {dateLabel && (
        <span className="shrink-0 text-xs text-muted-foreground">{dateLabel}</span>
      )}
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        className="opacity-0 shrink-0 group-hover:opacity-100"
        onClick={() => remove(item.id)}
        aria-label="Remove"
      >
        <Trash2Icon className="size-3.5" />
      </Button>
    </li>
  );
}

export function TodoList({ groupByDate = false }: { groupByDate?: boolean }) {
  const items = useTodoStore((s) => s.items);

  useEffect(() => {
    useTodoStore.persist.rehydrate();
  }, []);

  const grouped = useMemo(() => (groupByDate ? groupItemsByDate(items) : null), [items, groupByDate]);

  const content =
    items.length === 0 ? (
      <div className="px-2 py-8 text-center text-muted-foreground text-sm">
        No focuses yet. Add items from your chat with Agatha.
      </div>
    ) : groupByDate && grouped ? (
      <div className="flex flex-col gap-4">
        {grouped.map(({ section, items: sectionItems }) => (
          <div key={section}>
            <h3 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {section}
            </h3>
            <ul className="flex flex-col">
              {sectionItems.map((item) => (
                <TodoItemRow key={item.id} item={item} showDate={false} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    ) : (
      <ul className="flex flex-1 flex-col overflow-y-auto">
        {items.map((item) => (
          <TodoItemRow key={item.id} item={item} showDate={groupByDate} />
        ))}
      </ul>
    );

  return (
    <aside
      className={cn(
        "flex min-h-0 w-full flex-1 flex-col",
        !groupByDate && "border-border bg-card md:w-72 md:shrink-0 md:border-r"
      )}
      aria-label={groupByDate ? "Focuses" : "My todos"}
    >
      {!groupByDate && (
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <ListTodoIcon className="size-4 shrink-0 text-muted-foreground" />
          <h2 className="font-semibold text-foreground text-sm">My todos</h2>
        </div>
      )}
      {content}
    </aside>
  );
}
