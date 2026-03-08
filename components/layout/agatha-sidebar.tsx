"use client";

import { useState } from "react";
import Link from "next/link";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Home, User, MessageCircle, Sparkles, LayoutGrid } from "lucide-react";
import { BlockDemoModal } from "@/components/blocks/BlockDemoModal";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
} from "@/components/ui/sidebar";

const menuButtonClass =
  "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:!size-9 group-data-[collapsible=icon]:rounded-lg";

export function AgathaSidebar({ children }: { children: React.ReactNode }) {
  const [blockDemoOpen, setBlockDemoOpen] = useState(false);
  return (
    <SidebarProvider defaultOpen={false}>
      <Sidebar collapsible="icon" side="left">
        <SidebarHeader className="flex flex-col items-center gap-3 border-b border-sidebar-border px-3 py-4 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:py-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#2D6A4F] text-white group-data-[collapsible=icon]:size-9">
            <Sparkles className="size-5 shrink-0 group-data-[collapsible=icon]:size-4" aria-hidden />
          </div>
          <span
            className="text-sm font-semibold text-sidebar-foreground whitespace-nowrap group-data-[collapsible=icon]:hidden"
            data-sidebar="logo-label"
          >
            Agatha
          </span>
        </SidebarHeader>
        <SidebarContent className="px-2 py-3 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:py-2">
          <SidebarGroup className="p-0">
            <SidebarGroupContent>
              <SidebarMenu className="gap-1.5">
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Homepage" size="lg" className={menuButtonClass}>
                    <Link href="/homepage">
                      <Home className="size-5 shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">Homepage</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Profile" size="lg" className={menuButtonClass}>
                    <Link href="/profile">
                      <User className="size-5 shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">Profile</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    tooltip="Chats"
                    size="lg"
                    className={menuButtonClass}
                  >
                    <MessageCircle className="size-5 shrink-0" />
                    <span className="group-data-[collapsible=icon]:hidden">Chats</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    type="button"
                    tooltip="Block demo"
                    size="lg"
                    className={menuButtonClass}
                    onClick={() => setBlockDemoOpen(true)}
                  >
                    <LayoutGrid className="size-5 shrink-0" />
                    <span className="group-data-[collapsible=icon]:hidden">Block demo</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="mt-auto border-t border-sidebar-border px-2 pt-3 pb-2 group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:pt-0 group-data-[collapsible=icon]:pb-2">
          <div className="flex justify-center group-data-[collapsible=icon]:justify-center">
            <Show when="signed-out">
              <div className="flex gap-2 group-data-[collapsible=icon]:flex-col">
                <SignInButton />
                <SignUpButton />
              </div>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <BlockDemoModal open={blockDemoOpen} onClose={() => setBlockDemoOpen(false)} />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
