import { Type } from "lucide-react";{ Transaction, TransactionType } from "@prisma/client";


export interface TransactionFilter  {
 userId: string,
 date?: {
    gte: Date;
    lte: Date;
    },
    type?: TransactionType;
    categoryId: string;
}