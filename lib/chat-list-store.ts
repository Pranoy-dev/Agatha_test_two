import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ChatListEntry = {
  id: string;
  title: string;
  createdAt: number;
};

type ChatListState = {
  entries: ChatListEntry[];
  addEntry: (title: string) => string;
  removeEntry: (id: string) => void;
  clearEntries: () => void;
};

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const useChatListStore = create<ChatListState>()(
  persist(
    (set) => ({
      entries: [],
      addEntry: (title) => {
        const id = generateId();
        const entry: ChatListEntry = {
          id,
          title: title.slice(0, 80) || "Chat",
          createdAt: Date.now(),
        };
        set((s) => ({ entries: [entry, ...s.entries] }));
        return id;
      },
      removeEntry: (id) =>
        set((s) => ({ entries: s.entries.filter((e) => e.id !== id) })),
      clearEntries: () => set({ entries: [] }),
    }),
    { name: "employee-companion-chat-list", skipHydration: true }
  )
);
