"use client";

import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { AddExpenseDialog } from '@/components/add-expense-dialog';
import { useSidebar } from '@/components/ui/sidebar';

export function Header() {
  const { isMobile } = useSidebar();
  const [isAddExpenseOpen, setAddExpenseOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        {isMobile && <SidebarTrigger />}
        <h1 className="text-xl font-semibold md:text-2xl">Dashboard</h1>
        <div className="ml-auto">
          <Button onClick={() => setAddExpenseOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Expense
          </Button>
        </div>
      </header>
      <AddExpenseDialog open={isAddExpenseOpen} onOpenChange={setAddExpenseOpen} />
    </>
  );
}
