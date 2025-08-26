
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type LeaderboardEntry } from "@/lib/types";
import { Crown, Medal, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Ben Carter", xp: 3200, avatarUrl: "https://picsum.photos/100/100?student=2" },
  { rank: 2, name: "Chloe Davis", xp: 2950, avatarUrl: "https://picsum.photos/100/100?student=3" },
  { rank: 3, name: "Alex Doe", xp: 2800, avatarUrl: "https://picsum.photos/100/100" },
  { rank: 4, name: "Eva Williams", xp: 2500, avatarUrl: "https://picsum.photos/100/100?student=4" },
  { rank: 5, name: "Aisha Ahmed", xp: 2200, avatarUrl: "https://picsum.photos/100/100?student=1" },
];

const rankIcons: { [key: number]: React.ReactNode } = {
  1: <Crown className="h-6 w-6 text-yellow-500" />,
  2: <Medal className="h-6 w-6 text-slate-400" />,
  3: <Trophy className="h-6 w-6 text-amber-700" />,
};

function LeaderboardSkeleton() {
  return (
    <Card className="shadow-lg rounded-xl">
      <CardHeader>
        <Skeleton className="h-7 w-40" />
        <Skeleton className="h-4 w-52" />
      </CardHeader>
      <CardContent className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton className="h-5 w-5" />
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex-1 space-y-1">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-3 w-1/4" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLeaderboard(mockLeaderboard);
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LeaderboardSkeleton />;
  }

  return (
    <Card className="shadow-lg rounded-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Trophy className="text-primary" />
            Weekly Leaderboard
        </CardTitle>
        <CardDescription>See how you stack up against other students.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {leaderboard.map((entry) => (
            <li key={entry.rank} className="flex items-center gap-4">
              <div className="w-6 text-center font-bold text-xl text-primary">
                {rankIcons[entry.rank] || entry.rank}
              </div>
              <Avatar className="h-10 w-10 border-2 border-accent">
                <AvatarImage src={entry.avatarUrl} alt={entry.name} data-ai-hint="profile picture" />
                <AvatarFallback>{entry.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold">{entry.name}</p>
                <p className="text-sm text-muted-foreground">{entry.xp.toLocaleString()} XP</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
