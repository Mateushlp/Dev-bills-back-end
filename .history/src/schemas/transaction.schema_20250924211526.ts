import { TransactionType } from "@prisma/client";
import { ObjectId } from "mongodb";
import { z } from "zod";

const isValidObjectId = (id: string): boolean => ObjectId.isValid(id);

// Enum simples usando z.enum com strings literais
const transactionTypeEnum = z.enum([TransactionType.expense, TransactionType.income]);

export const createTransactionSchema = z.object({
  description: z.string().min(1, "Descrição obrigatória"),
  amount: z.number().positive("Valor deve ser positivo"),
  date: z.coerce.date().refine(d => !isNaN(d.getTime()), { message: "Data inválida" }),
  categoryId: z.string().refine(isValidObjectId, { message: "Categoria inválida" }),
  type: transactionTypeEnum,
});

export const getTransactionSchema = z.object({
  month: z.string().optional(),
  year: z.string().optional(),
  type: transactionTypeEnum.optional(),
  categoryId: z.string().refine(isValidObjectId, { message: "Categoria inválida" }).optional(),
});

export const getTransactionsSummarySchema = z.object({
  month: z.string({ required_error: "O mês é obrigatório" }),
  year: z.string({ required_error: "O ano é obrigatório" }),
});

export const getHistoricalTransactionsSchema = z.object({
  month: z.coerce.number().min(1).max(12),
  year: z.coerce.number().min(2000).max(2100),
  months: z.coerce.number().min(1).max(12).optional(),
});

export const deleteTransactionSchema = z.object({
  id: z.string().refine(isValidObjectId, { message: "ID Inválido" }),
});

// Tipos TS inferidos
export type GetHistoricalTransactionsQuery = z.infer<typeof getHistoricalTransactionsSchema>;
export type GetTransactionsQuery = z.infer<typeof getTransactionSchema>;
export type GetTransactionsSummarySchemaQuery = z.infer<typeof getTransactionsSummarySchema>;
export type DeleteTransactionParam = z.infer<typeof deleteTransactionSchema>;
