import { TransactionType } from "@prisma/client";
import { ObjectId } from "mongodb";
import { z } from "zod";

const isValidObjectId = (id: string): boolean => ObjectId.isValid(id);

// Enum do Prisma
const transactionTypeEnum = z.nativeEnum(TransactionType);

export const createTransactionSchema = z.object({
  description: z.string().min(1, { message: "Descrição obrigatória" }),
  amount: z.number().positive({ message: "Valor deve ser positivo" }),
  date: z.coerce.date(
    // AQUI: errorMap é passado diretamente como argumento
    { errorMap: () => ({ message: "Data inválida" }) }
  ),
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
  month: z.string(
    // AQUI: required_error é passado diretamente como argumento
    { required_error: "O mês é obrigatório" }
  ),
  year: z.string(
    // AQUI: required_error é passado diretamente como argumento
    { required_error: "O ano é obrigatório" }
  ),
});

export const getHistoricalTransactionsSchema = z.object({
  month: z.coerce.number().min(1).max(12),
  year: z.coerce.number().min(2000).max(2100),
  months: z.coerce.number().min(1).max(12).optional(),
});

export const deleteTransactionSchema = z.object({
  id: z.string().refine(isValidObjectId, { message: "ID inválido" }),
});

// Tipos TS inferidos
export type GetHistoricalTransactionsQuery = z.infer<typeof getHistoricalTransactionsSchema>;
export type GetTransactionsQuery = z.infer<typeof getTransactionSchema>;
export type GetTransactionsSummarySchemaQuery = z.infer<typeof getTransactionsSummarySchema>;
export type DeleteTransactionParam = z.infer<typeof deleteTransactionSchema>;