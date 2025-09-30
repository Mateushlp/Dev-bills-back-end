// transaction.schema.ts
import { TransactionType } from "@prisma/client";
import { ObjectId } from "mongodb";
import { z } from "zod";

const isValidObjectId = (id: string): boolean => ObjectId.isValid(id);

const transactionTypeEnum = z.nativeEnum(TransactionType);

export const createTransactionSchema = z.object({
  description: z.string().min(1, { message: "Descrição obrigatória" }),
  amount: z.number().positive({ message: "Valor deve ser positivo" }),
  date: z.coerce.date({
    errorMap: () => ({ message: "Data inválida" }),
  }),
  categoryId: z.string().refine(isValidObjectId, { message: "Categoria inválida" }),
  type: transactionTypeEnum,
});

export const getTransactionSchema = z.object({
  month: z.string().optional(), // Aqui month e year são strings opcionais
  year: z.string().optional(),
  type: transactionTypeEnum.optional(),
  categoryId: z.string().refine(isValidObjectId, { message: "Categoria inválida" }).optional(),
});

export const getTransactionsSummarySchema = z.object({
  // Se 'month' e 'year' na query string são sempre strings (que é o caso),
  // z.string() é o tipo correto.
  // A mensagem de erro para 'required_error' é passada como o primeiro argumento.
  month: z.string({ required_error: "O mês é obrigatório" }),
  year: z.string({ required_error: "O ano é obrigatório" }),
});

export const getHistoricalTransactionsSchema = z.object({
  // Aqui você está usando z.coerce.number() o que é ótimo para query strings
  // que você quer que sejam números.
  month: z.coerce.number().min(1).max(12),
  year: z.coerce.number().min(2000).max(2100),
  months: z.coerce.number().min(1).max(12).optional(),
});

export const deleteTransactionSchema = z.object({
  id: z.string().refine(isValidObjectId, { message: "ID inválido" }),
});

export type GetHistoricalTransactionsQuery = z.infer<typeof getHistoricalTransactionsSchema>;
export type GetTransactionsQuery = z.infer<typeof getTransactionSchema>;
export type GetTransactionsSummarySchemaQuery = z.infer<typeof getTransactionsSummarySchema>;
export type DeleteTransactionParam = z.infer<typeof deleteTransactionSchema>;