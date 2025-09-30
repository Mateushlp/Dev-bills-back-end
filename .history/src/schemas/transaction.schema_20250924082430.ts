import { TransactionType } from "@prisma/client";
import { ObjectId } from "mongodb";
import { z } from "zod";

const isValidObjectId = (id: string): boolean => ObjectId.isValid(id);

export const createTransactionSchema = z.object({
  description: z.string().min(1, "Descrição obrigatória"),
  amount: z.number().positive("Valor deve ser positivo"),
  date: z.coerce.date({
    errorMap: () => ({ message: "Data inválida" }),
  }),
  categoryId: z.string().refine((id) => ObjectId.isValid(id), {
    message: "Categoria inválida",
  }),
  type: transactionTypeEnum, // <-- aqui usamos o nativeEnum
});

export const transactionTypeEnum = z.nativeEnum(TransactionType);

// Usando no schema
export const createTransactionSchema = z.object({
  description: z.string().min(1, { message: "Descrição obrigatória" }),
  amount: z.number().positive({ message: "Valor deve ser positivo" }),
  date: z.coerce.date({ errorMap: () => ({ message: "Data inválida" }) }),
  categoryId: z.string().refine((id) => ObjectId.isValid(id), {
    message: "Categoria inválida",
  }),
  type: transactionTypeEnum,
});

export const getTransactionsSummarySchema = z.object({
	month: z.string({ message: "O mês é obrigatório" }),
	year: z.string({ message: "O ano é obrigatório" }),
});

export const getHistoricalTransactionsSchema = z.object({
	month: z.coerce.number().min(1).max(12),
	year: z.coerce.number().min(2000).max(2100),
	months: z.coerce.number().min(1).max(12).optional(),
});

export const deleteTransactionSchema = z.object({
	id: z.string().refine(isValidObjectId, {
		message: "ID Inválido",
	}),
})


export type GetHistoricalTransactionsQuery = z.infer<typeof getHistoricalTransactionsSchema>;
export type GetTransactionsQuery = z.infer<typeof getTransactionSchema>;
export type GetTransactionsSummarySchemaQuery = z.infer<typeof getTransactionsSummarySchema>;
export type DeleteTransactionParam = z.infer<typeof deleteTransactionSchema>