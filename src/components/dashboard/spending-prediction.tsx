"use client";

import { useEffect, useState } from 'react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { predictFutureSpending } from '@/ai/flows/predict-future-spending';
import { spendingData as historicalSpending } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Skeleton } from '@/components/ui/skeleton';

type SpendingPoint = { date: string; amount: number };

export function SpendingPrediction() {
  const [predictedSpending, setPredictedSpending] = useState<SpendingPoint[]>([]);
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchPrediction() {
      try {
        const result = await predictFutureSpending({
          spendingData: JSON.stringify(historicalSpending),
        });
        setPredictedSpending(JSON.parse(result.predictedSpending));
        setSummary(result.summary);
      } catch (error) {
        console.error('Failed to predict spending:', error);
        setSummary("Could not load spending prediction.");
      } finally {
        setIsLoading(false);
      }
    }
    fetchPrediction();
  }, []);

  const chartData = [
    ...historicalSpending.map(d => ({...d, type: 'historical'})),
    ...predictedSpending.map(d => ({...d, type: 'predicted'})),
  ].map(d => ({...d, date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}));


  const chartConfig = {
    amount: { label: 'Amount' },
    historical: { label: 'Historical', color: 'hsl(var(--chart-1))' },
    predicted: { label: 'Predicted', color: 'hsl(var(--chart-2))' },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending Prediction</CardTitle>
        <CardDescription>
          {isLoading ? (
            <Skeleton className="h-4 w-3/4" />
          ) : (
             summary || "Historical spending and AI-powered future prediction."
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-[250px] w-full" />
        ) : (
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <AreaChart data={chartData} margin={{ left: 12, right: 12 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 6)}
              />
              <YAxis
                tickFormatter={(value) => `$${value}`}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <defs>
                <linearGradient id="fillHistorical" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-historical)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-historical)" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="fillPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-predicted)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-predicted)" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <Area
                dataKey="amount"
                type="monotone"
                fill="url(#fillHistorical)"
                stroke="var(--color-historical)"
                stackId="a"
                hide={predictedSpending.length > 0}
              />
              <Area
                dataKey={(data) => data.type === 'predicted' ? data.amount : null}
                type="monotone"
                fill="url(#fillPredicted)"
                stroke="var(--color-predicted)"
                strokeDasharray="4 4"
                stackId="b"
              />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
