'use server';

/**
 * @fileOverview Automatically categorizes expenses using AI.
 *
 * - categorizeExpense - A function that categorizes an expense.
 * - CategorizeExpenseInput - The input type for the categorizeExpense function.
 * - CategorizeExpenseOutput - The return type for the categorizeExpense function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeExpenseInputSchema = z.object({
  transactionDescription: z
    .string()
    .describe('The description of the transaction, e.g., \'Starbucks Coffee\''),
  transactionAmount: z.number().describe('The amount of the transaction.'),
});

export type CategorizeExpenseInput = z.infer<typeof CategorizeExpenseInputSchema>;

const CategorizeExpenseOutputSchema = z.object({
  category: z
    .string()
    .describe(
      'The category of the expense, e.g., \'Food and Drink\', \'Transportation\', \'Housing\', etc.'
    ),
  confidence: z
    .number()
    .describe(
      'A number between 0 and 1 indicating the confidence level of the categorization.'
    ),
});

export type CategorizeExpenseOutput = z.infer<typeof CategorizeExpenseOutputSchema>;

export async function categorizeExpense(input: CategorizeExpenseInput): Promise<CategorizeExpenseOutput> {
  return categorizeExpenseFlow(input);
}

const categorizeExpensePrompt = ai.definePrompt({
  name: 'categorizeExpensePrompt',
  input: {schema: CategorizeExpenseInputSchema},
  output: {schema: CategorizeExpenseOutputSchema},
  prompt: `You are a personal finance expert. Your task is to categorize expenses based on their description and amount.

  Given the following transaction description and amount, determine the most appropriate expense category and provide a confidence level for your categorization.

  Transaction Description: {{{transactionDescription}}}
  Transaction Amount: {{{transactionAmount}}}

  Respond with the category and your confidence level. Ensure the category is one of the following: Food and Drink, Transportation, Housing, Utilities, Entertainment, Healthcare, Shopping, Travel, Education, Personal Care, or Other.
  The confidence level should be a number between 0 and 1.  Make sure the response is valid JSON.`,
});

const categorizeExpenseFlow = ai.defineFlow(
  {
    name: 'categorizeExpenseFlow',
    inputSchema: CategorizeExpenseInputSchema,
    outputSchema: CategorizeExpenseOutputSchema,
  },
  async input => {
    const {output} = await categorizeExpensePrompt(input);
    return output!;
  }
);
