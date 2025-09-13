"use server";

import { z } from "zod";
import { categorizeExpense } from "@/ai/flows/categorize-manually-added-expenses";
import { revalidatePath } from "next/cache";

const expenseSchema = z.object({
  description: z.string().min(1, "Description is required"),
  amount: z.coerce.number().positive("Amount must be positive"),
});

export async function addExpenseAction(formData: FormData) {
  const values = Object.fromEntries(formData.entries());
  const parsed = expenseSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const { category } = await categorizeExpense({
      description: parsed.data.description,
    });
    
    // In a real app, you would save the expense to your database here.
    // For this demo, we'll just log it to the console.
    console.log("New expense added:", {
      ...parsed.data,
      category,
      date: new Date().toISOString(),
    });

    // Revalidate the dashboard page to reflect the new expense (if it were saved)
    revalidatePath("/");

    return {
      success: true,
      message: `Expense added and categorized as '${category}'!`,
    };
  } catch (error) {
    console.error("Error adding expense:", error);
    return {
      success: false,
      message: "Failed to categorize and add expense.",
    };
  }
}
