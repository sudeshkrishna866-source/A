import type { Transaction, Goal, Budget, Category } from './types';

const today = new Date();
const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

export const transactions: Transaction[] = [
  { id: '1', date: new Date(firstDayOfMonth.setDate(2)).toISOString(), description: "Monthly Rent", amount: 1200, category: "Rent" },
  { id: '2', date: new Date(firstDayOfMonth.setDate(3)).toISOString(), description: "Groceries - SuperMart", amount: 75.50, category: "Groceries" },
  { id: '3', date: new Date(firstDayOfMonth.setDate(5)).toISOString(), description: "Gasoline", amount: 40.00, category: "Transportation" },
  { id: '4', date: new Date(firstDayOfMonth.setDate(7)).toISOString(), description: "Movie Night", amount: 35.00, category: "Entertainment" },
  { id: '5', date: new Date(firstDayOfMonth.setDate(8)).toISOString(), description: "Dinner with friends", amount: 60.00, category: "Dining" },
  { id: '6', date: new Date(firstDayOfMonth.setDate(10)).toISOString(), description: "Electricity Bill", amount: 85.00, category: "Utilities" },
  { id: '7', date: new Date(firstDayOfMonth.setDate(12)).toISOString(), description: "New Jacket", amount: 120.00, category: "Shopping" },
  { id: '8', date: new Date(firstDayOfMonth.setDate(15)).toISOString(), description: "Groceries - FreshFoods", amount: 55.20, category: "Groceries" },
  { id: '9', date: new Date(firstDayOfMonth.setDate(18)).toISOString(), description: "Textbook for Class", amount: 95.00, category: "Education" },
  { id: '10', date: new Date(firstDayOfMonth.setDate(20)).toISOString(), description: "Bus Fare", amount: 20.00, category: "Transportation" },
  { id: '11', date: new Date(firstDayOfMonth.setDate(22)).toISOString(), description: "Pharmacy", amount: 25.00, category: "Healthcare" },
];

export const goals: Goal[] = [
  {
    id: 'g1',
    name: 'Spring Break Trip',
    targetAmount: 800,
    currentAmount: 350,
    deadline: new Date(today.getFullYear(), 2, 15).toISOString(),
  },
  {
    id: 'g2',
    name: 'New Laptop',
    targetAmount: 1500,
    currentAmount: 600,
    deadline: new Date(today.getFullYear(), 5, 30).toISOString(),
  },
  {
    id: 'g3',
    name: 'Emergency Fund',
    targetAmount: 1000,
    currentAmount: 950,
    deadline: new Date(today.getFullYear() + 1, 0, 1).toISOString(),
  }
];

export const budgets: Budget[] = [
  { id: 'b1', category: 'Groceries', amount: 300, period: 'monthly' },
  { id: 'b2', category: 'Entertainment', amount: 150, period: 'monthly' },
  { id: 'b3', category: 'Dining', amount: 200, period: 'monthly' },
  { id: 'b4', category: 'Shopping', amount: 250, period: 'monthly' },
  { id: 'b5', category: 'Transportation', amount: 100, period: 'monthly' },
];

export const spendingData = transactions.map(t => ({ date: t.date, amount: t.amount }));
