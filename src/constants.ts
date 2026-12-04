export type BudgetType = {
  name: string;
  budget: number;
  limit: number;
};

export const BUDGETS: BudgetType[] = [
  {
    name: "Street",
    budget: 100,
    limit: 8,
  },
  {
    name: "Hero",
    budget: 125,
    limit: 12,
  },
];
