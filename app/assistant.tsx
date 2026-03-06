"use client";

import { useMemo } from "react";
import { AssistantRuntimeProvider } from "@assistant-ui/react";
import {
  useChatRuntime,
  AssistantChatTransport,
} from "@assistant-ui/react-ai-sdk";
import { lastAssistantMessageIsCompleteWithToolCalls } from "ai";
import { Thread } from "@/components/assistant-ui/thread";
import { ChecklistToolUI } from "@/components/assistant-ui/checklist-tool";
import { AddToTodoToolUI } from "@/components/assistant-ui/add-to-todo-tool";
import { MeetingsToolUI } from "@/components/assistant-ui/meetings-tool";
import { DecisionsToolUI } from "@/components/assistant-ui/decisions-tool";
import { AskYesNoToolUI } from "@/components/assistant-ui/ask-yes-no-tool";
import { OfferAddToChecklistToolUI } from "@/components/assistant-ui/offer-add-to-checklist-tool";
import { TodoContextProvider } from "@/components/companion/TodoContextProvider";
import { ChatMenu } from "@/components/companion/ChatMenu";
import { TodoPanel } from "@/components/companion/TodoPanel";

export const Assistant = () => {
  const transport = useMemo(
    () =>
      new AssistantChatTransport({
        api: "/api/chat",
      }),
    []
  );
  const runtime = useChatRuntime({
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
    transport,
  });

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <TodoContextProvider />
      <ChecklistToolUI />
      <AddToTodoToolUI />
      <MeetingsToolUI />
      <DecisionsToolUI />
      <AskYesNoToolUI />
      <OfferAddToChecklistToolUI />
      <div className="flex h-dvh flex-1 flex-row font-sans">
        <ChatMenu />
        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          <Thread />
        </main>
        <TodoPanel />
      </div>
    </AssistantRuntimeProvider>
  );
};
