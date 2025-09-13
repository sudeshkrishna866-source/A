import { goals } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { format, formatDistanceToNow } from 'date-fns';
import { Target } from 'lucide-react';

export function Goals() {
  return (
    <Card id="goals">
      <CardHeader>
        <CardTitle>Financial Goals</CardTitle>
        <CardDescription>Track your progress towards your savings goals.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {goals.length > 0 ? (
            goals.map(goal => {
              const progress = (goal.currentAmount / goal.targetAmount) * 100;
              return (
                <div key={goal.id}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium flex items-center gap-2">
                        <Target className="h-4 w-4 text-accent" />
                        {goal.name}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      <span className="font-medium text-card-foreground">${goal.currentAmount.toLocaleString()}</span> / ${goal.targetAmount.toLocaleString()}
                    </span>
                  </div>
                  <Progress value={progress} className="h-2 mb-1" />
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-muted-foreground">
                      {progress.toFixed(0)}% complete
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Due in {formatDistanceToNow(new Date(goal.deadline), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-muted-foreground text-center">No goals set yet.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
