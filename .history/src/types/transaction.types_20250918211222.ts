import type { Transaction, TransactionType } from "@prisma/client";

export interface TransactionFilter  {
 userId: string,
 date?: {
    user
    gte: Date;
    lte: Date;
    },
    type?: TransactionType;
    categoryId: string;
}