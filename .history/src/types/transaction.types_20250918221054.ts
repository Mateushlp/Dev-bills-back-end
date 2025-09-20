import type { Category, Transaction, TransactionType } from "@prisma/client";

export interface TransactionFilter  {
 userId: string,
 date?: {
    userId: string;
    gte: Date;
    lte: Date;
    },
    type?: TransactionType;
    categoryId?: string;
}

export interface TransactionSummary{
    totalExpenses: number;
    totalIncomes: number;
    balance:number;
    expensesByCategory: CategorySummary[]; 
