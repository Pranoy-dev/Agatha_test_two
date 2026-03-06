"use client";

import { ListTodoIcon, PanelRightCloseIcon } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useTodoPanelStore } from "@/lib/todo-panel-store";
import { TodoList } from "./TodoList";
import { Button } from "@/components/ui/button";

export function TodoPanel() {
  const isOpen = useTodoPanelStore((s) => s.isOpen);
  const open = useTodoPanelStore((s) => s.open);
  const close = useTodoPanelStore((s) => s.close);

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={(openState) => (openState ? open() : close())}
    >
      <aside
        className="flex flex-row border-border bg-card md:shrink-0"
        aria-label="My todos"
      >
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="flex h-full min-w-14 flex-shrink-0 items-center justify-center gap-1.5 rounded-l-md border-l border-border bg-sidebar px-3 text-sidebar-foreground transition-colors duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:scale-[0.98]"
            aria-label={isOpen ? "Close tasks" : "Open tasks"}
            aria-expanded={isOpen}
          >
            <ListTodoIcon className="size-4 shrink-0" />
            <span className="text-sm font-medium">Tasks</span>
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="flex data-[state=closed]:hidden">
          <div className="flex w-72 flex-col border-l border-border">
            <div className="flex justify-end border-b border-border px-2 py-1">
              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                onClick={() => close()}
                aria-label="Close todo list"
              >
                <PanelRightCloseIcon className="size-4" />
              </Button>
            </div>
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
              <TodoList />
            </div>
          </div>
        </CollapsibleContent>
      </aside>
    </Collapsible>
  );
}
