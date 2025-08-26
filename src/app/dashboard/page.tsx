import GamificationProfile from '@/components/dashboard/gamification-profile';
import Leaderboard from '@/components/dashboard/leaderboard';
import PaymentVerification from '@/components/dashboard/payment-verification';
import TaskList from '@/components/dashboard/task-list';
import { Button } from '@/components/ui/button';
import { ArrowLeft, UserCog } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <header className="sticky top-0 z-10 w-full border-b bg-card shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <h1 className="text-2xl font-bold text-primary">Student Dashboard</h1>
          <div className="flex items-center gap-4">
            <Link href="/instructor">
                <Button variant="secondary">
                    <UserCog className="mr-2 h-4 w-4" />
                    Instructor Panel
                </Button>
            </Link>
            <Link href="/">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <TaskList />
          </div>
          <div className="space-y-6 lg:space-y-8">
            <GamificationProfile />
            <Leaderboard />
            <PaymentVerification />
          </div>
        </div>
      </main>
    </div>
  );
}
