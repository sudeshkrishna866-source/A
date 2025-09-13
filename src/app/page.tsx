import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { Budgets } from '@/components/dashboard/budgets';
import { Goals } from '@/components/dashboard/goals';
import { Overview } from '@/components/dashboard/overview';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { SpendingBreakdown } from '@/components/dashboard/spending-breakdown';
import { SpendingPrediction } from '@/components/dashboard/spending-prediction';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function Home() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex flex-col h-screen bg-background">
          <Header />
          <main
            id="dashboard"
            className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8"
          >
            <div className="grid gap-6 md:gap-8">
              <Overview />
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
                <div className="lg:col-span-3">
                  <SpendingPrediction />
                </div>
                <div className="lg:col-span-2">
                  <SpendingBreakdown />
                </div>
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
                <Budgets />
                <Goals />
              </div>
              <RecentTransactions />
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
