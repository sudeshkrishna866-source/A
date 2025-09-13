export const CATEGORIES = [
  "Groceries",
  "Transportation",
  "Entertainment",
  "Utilities",
  "Rent",
  "Dining",
  "Shopping",
  "Travel",
  "Healthcare",
  "Education",
  "Personal Care",
  "Other",
] as const;

export type Category = typeof CATEGORIES[number];

export type Transaction = {
  id: string;
  date: string; // ISO string
  description: string;
  amount: number;
  category: Category;
};

export type Goal = {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string; // ISO string
};

export type Budget = {
  id: string;
  category: Category;
  amount: number;
  period: 'monthly' | 'weekly';
};
