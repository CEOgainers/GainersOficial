import GamificationProfile from '@/components/dashboard/gamification-profile';
import PaymentVerification from '@/components/dashboard/payment-verification';
import TaskList from '@/components/dashboard/task-list';

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <header className="sticky top-0 z-10 w-full border-b bg-card shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <h1 className="text-2xl font-bold text-primary">Gainers Future</h1>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <TaskList />
          </div>
          <div className="space-y-6 lg:space-y-8">
            <GamificationProfile />
            <PaymentVerification />
          </div>
        </div>
      </main>
    </div>
  );
}
