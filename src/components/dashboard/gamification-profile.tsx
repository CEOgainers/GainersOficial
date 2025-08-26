"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { type UserProfile } from "@/lib/types";
import { Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";

const mockProfile: UserProfile = {
  name: "Alex Doe",
  avatarUrl: "https://picsum.photos/100/100",
  level: 5,
  xp: 1250,
  xpForNextLevel: 2000,
};

function GamificationProfileSkeleton() {
  return (
    <Card className="shadow-lg">
      <CardHeader className="flex flex-row items-center gap-4 pb-4">
        <Skeleton className="h-14 w-14 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-4 w-1/4" />
            </div>
            <Skeleton className="h-3 w-full" />
        </div>
      </CardContent>
    </Card>
  );
}

export default function GamificationProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProfile(mockProfile);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading || !profile) {
    return <GamificationProfileSkeleton />;
  }

  const progressPercentage = (profile.xp / profile.xpForNextLevel) * 100;

  return (
    <Card className="shadow-lg rounded-xl overflow-hidden">
      <CardHeader className="flex flex-row items-center gap-4 bg-card p-4">
        <Avatar className="h-14 w-14 border-2 border-primary">
          <AvatarImage src={profile.avatarUrl} alt={profile.name} data-ai-hint="profile picture" />
          <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="text-xl font-bold">{profile.name}</CardTitle>
          <CardDescription className="flex items-center gap-2 text-primary">
            <Trophy className="h-5 w-5 text-accent-foreground" fill="var(--accent)"/> Level {profile.level}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div>
            <div className="mb-2 flex justify-between font-mono text-sm text-muted-foreground">
                <span>XP: {profile.xp}</span>
                <span>Next Level: {profile.xpForNextLevel}</span>
            </div>
          <Progress value={progressPercentage} className="h-3" />
        </div>
      </CardContent>
    </Card>
  );
}
