import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TodoItem = {
  id: string;
  label: string;
  done: boolean;
  createdAt: number;
};

type TodoState = {
  items: TodoItem[];
  addItems: (labels: string[]) => void;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  setItems: (items: TodoItem[]) => void;
};

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      items: [],
      addItems: (labels) =>
        set((state) => {
          const newItems: TodoItem[] = labels
            .filter((l) => l.trim())
            .map((label) => ({
              id: generateId(),
              label: label.trim(),
              done: false,
              createdAt: Date.now(),
            }));
          return { items: [...state.items, ...newItems] };
        }),
      toggle: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, done: !item.done } : item
          ),
        })),
      remove: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      setItems: (items) => set({ items }),
    }),
    {
      name: "employee-companion-todos",
      skipHydration: true,
    }
  )
);
