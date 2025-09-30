import type { TransactionType } from "@prisma/client";
import type { CategorySummary } from "./category.types";

export const TransactionType = {
  EXPENSE: "expense",
  INCOME: "income",
} as const;

export type TransactionType = typeof TransactionType[keyof typeof TransactionType];



export interface TransactionFilter {
	userId: string;
	date?: {
		gte: Date;
		lte: Date;
	};
	type?: TransactionType;
	categoryId?: string;
}

export interface TransactionSummary {
	totalExpenses: number;
	totalIncomes: number;
	balance: number;
	expenseCategory: CategorySummary[];
}


