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
