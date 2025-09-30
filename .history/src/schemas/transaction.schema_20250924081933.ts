import { TransactionType } from "@prisma/client";
import { ObjectId } from "mongodb";
import { z } from "zod";

// Função para validar ObjectId do MongoDB
const isValidObjectId = (id: string): boolean => ObjectId.isValid(id);

// Schema para criar uma transação
export const createTransactionSchema = z.object({
	description: z.string().min(1, "Descrição obrigatória"),
	amount: z.number().positive("Valor deve ser positivo"),
	date: z.coerce.date({
		errorMap: () => ({ message: "Data inválida" }),
	}),
	categoryId: z.string().refine(isValidObjectId, {
		message: "Categoria inválida",
	}),
	type: z.enum([TransactionType.expense, TransactionType.income], {
		errorMap: () => ({ message: "Tipo de transação inválido" }),
	}),
});

// Schema para buscar transações com filtros opcionais
export const getTransactionSchema = z.object({
	month: z.string().optional(),
	year: z.string().optional(),
	type: z.enum([TransactionType.expense, TransactionType.income], {
		errorMap: () => ({ message: "Tipo de transação inválido" }),
	}).optional(),
	categoryId: z.string().refine(isValidObjectId, {
		message: "Categoria inválida",
	}).optional(),
});

// Schema para resumo mensal de transações
export const getTransactionsSummarySchema = z.object({
	month: z.string({ message: "O mês é obrigatório" }),
	year: z.string({ message: "O ano é obrigatório" }),
});

// Schema para histórico de transações
export const getHistoricalTransactionsSchema = z.object({
	month: z.coerce.number().min(1).max(12),
	year: z.coerce.number().min(2000).max(2100),
	months: z.coerce.number().min(1).max(12).optional(),
});

// Schema para deletar transação
export const deleteTransactionSchema = z.object({
	id: z.string().refine(isValidObjectId, {
		message: "ID Inválido",
	}),
});

// Tipagens TypeScript a partir dos schemas
export type GetHistoricalTransactionsQuery = z.infer<typeof getHistoricalTransactionsSchema>;
export type GetTransactionsQuery = z.infer<typeof getTransactionSchema>;
export type GetTransactionsSummarySchemaQuery = z.infer<typeof getTransactionsSummarySchema>;
export type DeleteTransactionParam = z.infer<typeof deleteTransactionSchema>;
export type CreateTransactionBody = z.infer<typeof createTransactionSchema>;
