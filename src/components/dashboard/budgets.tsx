"use client";

import { useEffect } from 'react';
import { budgets, transactions } from '@/lib/data';
import type { Category } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const ICONS: Record<Category, string> = {
  Groceries: " groceries",
  Transportation: " bus",
  Entertainment: " ticket",
  Utilities: " lightning",
  Rent: " house",
  Dining: " food",
  Shopping: " shopping",
  Travel: " travel",
  Healthcare: " health",
  Education: " education",
  PersonalCare: " spa",
  Other: " other",
};

export function Budgets() {
  const { toast } = useToast();

  const spendingByCategory = transactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {} as Record<Category, number>);

  const budgetStatus = budgets.map(budget => {
    const spent = spendingByCategory[budget.category] || 0;
    const progress = Math.min((spent / budget.amount) * 100, 100);
    return { ...budget, spent, progress };
  });

  useEffect(() => {
    const alertedBudgets = new Set();
    budgetStatus.forEach(b => {
      if (b.progress >= 90 && !alertedBudgets.has(b.id)) {
        toast({
          title: "Budget Alert",
          description: `You've used ${b.progress.toFixed(0)}% of your ${b.category} budget.`,
          variant: b.progress >= 100 ? "destructive" : "default",
        });
        alertedBudgets.add(b.id);
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [budgetStatus.length]);

  return (
    <Card id="budgets">
      <CardHeader>
        <CardTitle>Budgets</CardTitle>
        <CardDescription>Your monthly budget status.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {budgetStatus.length > 0 ? (
            budgetStatus.map(budget => (
              <div key={budget.id}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">{budget.category}</span>
                  <span className="text-sm text-muted-foreground">
                    <span className={`font-medium ${budget.progress >= 100 ? 'text-destructive' : 'text-card-foreground'}`}>
                      ${budget.spent.toFixed(2)}
                    </span> / ${budget.amount.toFixed(2)}
                  </span>
                </div>
                <Progress value={budget.progress} className="h-2" />
              </div>
            ))
          ) : (
            <p className="text-muted-foreground text-center">No budgets set.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
