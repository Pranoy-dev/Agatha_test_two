"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PERSONALITY_TYPES } from "@/components/profile/personality-types";
import {
  PROFILE_HERO,
  PERSONALITY_TESTS_LIST,
  MEMORIES_PERSONALITY_SUMMARY,
  MEMORIES_TRAITS,
  MEMORIES_STRENGTHS,
  MEMORIES_WEAKNESSES,
  MEMORIES_IMPROVEMENTS,
} from "@/lib/profile-mock-data";
import { cn } from "@/lib/utils";

type ProfileView = "tests" | "memories";

export type SupabaseProfileProps = {
  displayName: string | null;
  avatarUrl: string | null;
};

export function ProfilePageContent({
  onStartTest,
  supabaseProfile,
}: {
  onStartTest?: (id: string) => void;
  supabaseProfile?: SupabaseProfileProps | null;
}) {
  const typeInfo = PERSONALITY_TYPES[PROFILE_HERO.typeId];
  const [profileView, setProfileView] = useState<ProfileView>("memories");
  const displayName = supabaseProfile?.displayName ?? PROFILE_HERO.name;
  const initials = displayName.trim()
    ? displayName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {/* Hero */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-7">
        <div className="relative shrink-0">
          <Avatar className="h-[88px] w-[88px] rounded-2xl border-2 border-[#FDFCFA] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
            {supabaseProfile?.avatarUrl && (
              <AvatarImage src={supabaseProfile.avatarUrl} alt="" className="rounded-2xl object-cover" />
            )}
            <AvatarFallback className="rounded-2xl bg-gradient-to-br from-[#2D6A4F] via-[#52B788] to-[#95D5B2] text-[#FDFCFA] text-2xl font-serif-home font-normal">
              {initials}
            </AvatarFallback>
          </Avatar>
          <button
            type="button"
            className="absolute bottom-0.5 right-0.5 flex size-6 items-center justify-center rounded-full border border-black/[0.08] bg-[#FDFCFA] text-[11px] text-[#78716C] hover:bg-[#F0EDE8]"
            aria-label="Edit avatar"
          >
            <Pencil className="size-3" />
          </button>
        </div>
        <div className="min-w-0 flex-1 pb-0.5">
          <h1 className="font-serif-home text-2xl font-normal text-[#1C1917] sm:text-[28px] leading-tight">
            {displayName}
          </h1>
          <div className="mt-2.5">
            <Badge className="rounded-full border-0 bg-[#D8F3DC] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#2D6A4F] hover:bg-[#D8F3DC]">
              {PROFILE_HERO.typeId} · {typeInfo.name} · {PROFILE_HERO.typeLabel}
            </Badge>
          </div>
        </div>
        <div className="flex shrink-0 gap-2.5 pb-0.5">
          <Button variant="ghost" size="sm" className="border border-black/[0.08] bg-[#F0EDE8] text-[#78716C] hover:bg-[#E8E4DE] hover:text-[#1C1917]">
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Combined card with view toggle */}
      <Card className="border border-black/[0.08] bg-[#FDFCFA] py-0 shadow-none">
        <CardHeader className="border-b border-black/[0.08] py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tabs
              value={profileView}
              onValueChange={(v) => setProfileView(v as ProfileView)}
              className="w-full min-w-0 sm:w-auto"
            >
              <TabsList className="h-auto rounded-full border border-black/[0.08] bg-[#F0EDE8] p-1">
                <TabsTrigger value="memories" className="rounded-full text-xs data-[state=active]:bg-[#2D6A4F] data-[state=active]:text-white">
                  Memories
                </TabsTrigger>
                <TabsTrigger value="tests" className="rounded-full text-xs data-[state=active]:bg-[#2D6A4F] data-[state=active]:text-white">
                  Personality Tests
                </TabsTrigger>
              </TabsList>
            </Tabs>
            {profileView === "tests" && (
              <CardAction>
                <button type="button" className="text-xs font-medium text-[#2D6A4F] hover:underline">
                  + Add test
                </button>
              </CardAction>
            )}
          </div>
        </CardHeader>
        <CardContent className="py-5">
          <Tabs value={profileView} onValueChange={(v) => setProfileView(v as ProfileView)} className="w-full">
            <TabsContent value="tests" className="mt-0">
              <Tabs defaultValue="incomplete" className="w-full">
                <TabsList className="mb-4 h-auto flex-wrap gap-1.5 rounded-full border border-black/[0.08] bg-[#F0EDE8] p-1">
                  <TabsTrigger value="incomplete" className="rounded-full text-xs data-[state=active]:bg-[#2D6A4F] data-[state=active]:text-white">
                    Incomplete
                  </TabsTrigger>
                  <TabsTrigger value="done" className="rounded-full text-xs data-[state=active]:bg-[#2D6A4F] data-[state=active]:text-white">
                    Done
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="incomplete" className="mt-0 flex flex-col gap-2.5">
                  {PERSONALITY_TESTS_LIST.filter((test) => test.status !== "done").map((test) => {
                    const isClickable = test.canStart && onStartTest;
                    return (
                      <div
                        key={test.id}
                        role={isClickable ? "button" : undefined}
                        tabIndex={isClickable ? 0 : undefined}
                        onClick={isClickable ? () => onStartTest(test.id) : undefined}
                        onKeyDown={isClickable ? (e) => e.key === "Enter" && onStartTest?.(test.id) : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-lg border border-black/[0.08] p-3 transition-colors",
                          isClickable && "cursor-pointer hover:bg-[#F0EDE8]",
                          test.status === "pending" && "opacity-60"
                        )}
                      >
                        <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg text-base", test.iconBg)}>
                          {test.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-medium text-[#1C1917]">{test.name}</p>
                          <p className="text-[11px] text-[#78716C] mt-0.5">{test.result}</p>
                        </div>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "shrink-0 text-[10px] font-semibold",
                            test.status === "pending" && "border border-dashed border-black/[0.08] bg-[#F0EDE8] text-[#78716C]",
                            test.status === "locked" && "border-0 bg-[#F0EDE8] text-[#78716C] hover:bg-[#F0EDE8]"
                          )}
                        >
                          {test.status === "pending" ? "Start →" : "Locked"}
                        </Badge>
                      </div>
                    );
                  })}
                </TabsContent>
                <TabsContent value="done" className="mt-0 flex flex-col gap-2.5">
                  {PERSONALITY_TESTS_LIST.filter((test) => test.status === "done").map((test) => {
                    const isClickable = test.canStart && onStartTest;
                    return (
                      <div
                        key={test.id}
                        role={isClickable ? "button" : undefined}
                        tabIndex={isClickable ? 0 : undefined}
                        onClick={isClickable ? () => onStartTest(test.id) : undefined}
                        onKeyDown={isClickable ? (e) => e.key === "Enter" && onStartTest?.(test.id) : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-lg border border-black/[0.08] p-3 transition-colors",
                          isClickable && "cursor-pointer hover:bg-[#F0EDE8]"
                        )}
                      >
                        <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg text-base", test.iconBg)}>
                          {test.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-medium text-[#1C1917]">{test.name}</p>
                          <p className="text-[11px] text-[#78716C] mt-0.5">{test.result}</p>
                        </div>
                        <Badge
                          variant="secondary"
                          className="shrink-0 border-0 bg-[#D8F3DC] text-[10px] font-semibold text-[#2D6A4F] hover:bg-[#D8F3DC]"
                        >
                          Done
                        </Badge>
                      </div>
                    );
                  })}
                </TabsContent>
              </Tabs>
            </TabsContent>
            <TabsContent value="memories" className="mt-0">
              <p className="mb-4 text-xs italic leading-relaxed text-[#78716C]">
                What Agatha has learned about you over time — from your check-ins, decisions, and patterns.
              </p>
              <Tabs defaultValue="personality" className="w-full">
                <TabsList className="mb-4 h-auto flex-wrap gap-1.5 rounded-full border border-black/[0.08] bg-[#F0EDE8] p-1">
                  <TabsTrigger value="personality" className="rounded-full text-xs data-[state=active]:bg-[#2D6A4F] data-[state=active]:text-white">
                    Personality
                  </TabsTrigger>
                  <TabsTrigger value="strengths" className="rounded-full text-xs data-[state=active]:bg-[#2D6A4F] data-[state=active]:text-white">
                    Strengths
                  </TabsTrigger>
                  <TabsTrigger value="weaknesses" className="rounded-full text-xs data-[state=active]:bg-[#2D6A4F] data-[state=active]:text-white">
                    Weaknesses
                  </TabsTrigger>
                  <TabsTrigger value="improvement" className="rounded-full text-xs data-[state=active]:bg-[#2D6A4F] data-[state=active]:text-white">
                    Improvement
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="personality" className="mt-0">
                  <p className="font-serif-home text-base leading-relaxed text-[#1C1917] mb-4">
                    {MEMORIES_PERSONALITY_SUMMARY}
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {MEMORIES_TRAITS.map((trait) => (
                      <div key={trait.label} className="flex items-center gap-3">
                        <span className="w-[140px] shrink-0 text-xs text-[#78716C]">{trait.label}</span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#F0EDE8]">
                          <div
                            className="h-full rounded-full transition-[width] duration-1000 ease-out"
                            style={{ width: `${trait.value}%`, backgroundColor: trait.color }}
                          />
                        </div>
                        <span className="w-8 shrink-0 text-right text-xs text-[#78716C]">{trait.value}%</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="strengths" className="mt-0">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {MEMORIES_STRENGTHS.map((s) => (
                      <div
                        key={s.title}
                        className="rounded-lg border border-black/[0.08] bg-[#F0EDE8] p-3.5"
                      >
                        <div className="text-lg mb-2">{s.icon}</div>
                        <p className="text-[13px] font-medium text-[#1C1917] mb-1">{s.title}</p>
                        <p className="text-[11px] leading-relaxed text-[#78716C]">{s.desc}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="weaknesses" className="mt-0">
                  <div className="flex flex-col gap-2.5">
                    {MEMORIES_WEAKNESSES.map((w) => (
                      <div
                        key={w.title}
                        className="flex gap-3 rounded-lg border border-amber-200/30 bg-amber-50/30 p-3"
                      >
                        <div className="mt-1 size-2 shrink-0 rounded-full bg-[#9A3412]" />
                        <div>
                          <p className="text-[13px] font-medium text-[#1C1917] mb-0.5">{w.title}</p>
                          <p className="text-[11px] leading-relaxed text-[#78716C]">{w.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="improvement" className="mt-0">
                  <div className="flex flex-col gap-3">
                    {MEMORIES_IMPROVEMENTS.map((i) => (
                      <div
                        key={i.num}
                        className="flex gap-3 rounded-lg border border-blue-200/30 bg-blue-50/30 p-3.5 hover:bg-blue-50/50"
                      >
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-[11px] font-semibold text-[#1E40AF]">
                          {i.num}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-medium text-[#1C1917] mb-0.5">{i.title}</p>
                          <p className="text-[11px] leading-relaxed text-[#78716C] mb-1.5">{i.desc}</p>
                          <Badge className="h-fit rounded-full border-0 bg-[#DBEAFE] px-2 py-0.5 text-[10px] font-semibold text-[#1E40AF] hover:bg-[#DBEAFE]">
                            {i.tag}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

