"use client";

import Link from "next/link";
import { Home, User, MessageCircle, Sparkles } from "lucide-react";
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
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="mt-auto border-t border-sidebar-border px-2 pt-3 pb-2 group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:pt-0 group-data-[collapsible=icon]:pb-2" />
        <SidebarRail />
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
