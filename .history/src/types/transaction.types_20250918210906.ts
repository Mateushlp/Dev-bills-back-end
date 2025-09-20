

export interface TransactionFilter  {
 userId: string,
 date?: {
    gte: Date;
    lte: Date;
    },
    type?: 'income' | 'expense',
}