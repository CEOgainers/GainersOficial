export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'locked' | 'unlocked' | 'completed';
  action?: 'payment' | 'document' | null;
}

export interface UserProfile {
  name: string;
  avatarUrl: string;
  level: number;
  xp: number;
  xpForNextLevel: number;
}

export interface FeedbackComment {
    id: string;
    text: string;
    author: string;
}

export interface HighlightedContent {
    text: string;
    commentId: string | null;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  xp: number;
  avatarUrl: string;
}
