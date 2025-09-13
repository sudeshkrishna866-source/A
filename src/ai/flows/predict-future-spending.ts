'use server';

/**
 * @fileOverview Predicts future spending patterns based on historical data.
 *
 * - predictFutureSpending - A function that takes spending data and predicts future spending.
 * - PredictFutureSpendingInput - The input type for the predictFutureSpending function.
 * - PredictFutureSpendingOutput - The return type for the predictFutureSpending function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictFutureSpendingInputSchema = z.object({
  spendingData: z
    .string()
    .describe(
      'A stringified JSON array of spending objects with date and amount fields.'
    ),
});
export type PredictFutureSpendingInput = z.infer<
  typeof PredictFutureSpendingInputSchema
>;

const PredictFutureSpendingOutputSchema = z.object({
  predictedSpending: z
    .string()
    .describe(
      'A stringified JSON array of predicted spending objects with date and amount fields.'
    ),
  summary: z
    .string()
    .describe('A summary of the predicted spending patterns.'),
});
export type PredictFutureSpendingOutput = z.infer<
  typeof PredictFutureSpendingOutputSchema
>;

export async function predictFutureSpending(
  input: PredictFutureSpendingInput
): Promise<PredictFutureSpendingOutput> {
  return predictFutureSpendingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictFutureSpendingPrompt',
  input: {schema: PredictFutureSpendingInputSchema},
  output: {schema: PredictFutureSpendingOutputSchema},
  prompt: `You are a financial advisor who analyzes spending data and predicts future spending patterns.

Analyze the following spending data and provide a prediction of future spending patterns. The spending data is a JSON array of objects, where each object has a date and amount field.

Spending Data: {{{spendingData}}}

Provide the predicted spending as a JSON array of objects, where each object has a date and amount field. Also, provide a summary of the predicted spending patterns.

Make sure the predicted spending is also returned as a stringified JSON array.
`,
});

const predictFutureSpendingFlow = ai.defineFlow(
  {
    name: 'predictFutureSpendingFlow',
    inputSchema: PredictFutureSpendingInputSchema,
    outputSchema: PredictFutureSpendingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
