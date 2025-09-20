

export interface TransactionFilter  {
 userId: string,
 date?: {
    gte: Date;
    ltw: Date;
}