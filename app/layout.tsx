import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Lora, Epilogue } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AgathaSidebar } from "@/components/layout/agatha-sidebar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Agatha",
  description: "Employee companion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${lora.variable} ${epilogue.variable} font-sans-home min-h-dvh antialiased`}
      >
        <TooltipProvider delayDuration={0}>
          <AgathaSidebar>{children}</AgathaSidebar>
        </TooltipProvider>
      </body>
    </html>
  );
}
