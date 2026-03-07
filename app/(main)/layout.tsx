import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AgathaSidebar } from "@/components/layout/agatha-sidebar";

export default function MainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <header className="flex justify-end gap-2 p-2 border-b border-sidebar-border">
        <Show when="signed-out">
          <SignInButton />
          <SignUpButton />
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
      <TooltipProvider delayDuration={0}>
        <AgathaSidebar>{children}</AgathaSidebar>
      </TooltipProvider>
    </>
  );
}
