import { TooltipProvider } from "@/components/ui/tooltip";
import { AgathaSidebar } from "@/components/layout/agatha-sidebar";

export default function MainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <TooltipProvider delayDuration={0}>
      <AgathaSidebar>{children}</AgathaSidebar>
    </TooltipProvider>
  );
}
