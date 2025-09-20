

export interface TransactionFilter  {
 userId: string,
 date?: {
    gte?: Date;
    lt?: Date;
}