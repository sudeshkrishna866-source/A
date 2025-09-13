import { ArrowDown, ArrowUp, DollarSign, PiggyBank } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { transactions } from "@/lib/data";

export function Overview() {
  const totalSpending = transactions.reduce((sum, t) => sum + t.amount, 0);
  const mockIncome = 2500; // Mock data for income
  const savings = mockIncome - totalSpending;

  const overviewCards = [
    {
      title: "Total Spending",
      amount: totalSpending,
      icon: ArrowDown,
      color: "text-red-500",
      bgColor: "bg-red-100 dark:bg-red-900/50",
    },
    {
      title: "Income",
      amount: mockIncome,
      icon: ArrowUp,
      color: "text-green-500",
      bgColor: "bg-green-100 dark:bg-green-900/50",
    },
    {
      title: "Savings",
      amount: savings,
      icon: PiggyBank,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Transactions",
      amount: transactions.length,
      icon: DollarSign,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {overviewCards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle>{card.title}</CardTitle>
            <div className={`p-2 rounded-md ${card.bgColor}`}>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {card.title !== 'Transactions' && '$'}
              {card.amount.toLocaleString('en-US', {
                minimumFractionDigits: card.title === 'Transactions' ? 0 : 2,
                maximumFractionDigits: card.title === 'Transactions' ? 0 : 2,
              })}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              This month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
