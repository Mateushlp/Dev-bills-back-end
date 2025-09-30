import { TransactionType } from "@prisma/client";
import { ObjectId } from "mongodb";
import { z } from "zod";

const isValidObjectId = (id: string): boolean => ObjectId.isValid(id);

// Enum do Prisma
const transactionTypeEnum = z.nativeEnum(TransactionType);

export const createTransactionSchema = z.object({
  description: z.string().min(1, { message: "Descrição obrigatória" }),
  amount: z.number().positive({ message: "Valor deve ser positivo" }),
  // Para versões antigas, 'errorMap' não é um argumento direto para z.coerce.date
  // A mensagem de erro para data inválida geralmente virá da validação padrão
  // ou você teria que adicionar um .refine() para uma validação mais específica.
  // Vamos usar a forma mais simples que deve funcionar sem o erro de sobrecarga.
  date: z.coerce.date(), // Apenas z.coerce.date(), sem objeto de opções
  categoryId: z.string().refine(isValidObjectId, { message: "Categoria inválida" }),
  type: transactionTypeEnum,
});

export const getTransactionSchema = z.object({
  month: z.coerce.string().optional(),
  year: z.coerce.string().optional(),
  type: transactionTypeEnum.optional(),
  categoryId: z.string().refine(isValidObjectId, { message: "Categoria inválida" }).optional(),
});

export const getTransactionsSummarySchema = z.object({
  // Para versões antigas, 'required_error' não é um argumento direto para z.string.
  // Se o campo for obrigatório, a ausência dele já deve gerar um erro pelo .object().
  // Se precisar de uma mensagem específica para "obrigatório", Zod antigo não tem isso direto.
  // O z.string().min(1) também pode ser uma forma de garantir que não seja vazio.
  month: z.string().min(1, { message: "O mês é obrigatório" }), // Garante que não é string vazia
  year: z.string().min(1, { message: "O ano é obrigatório" }),   // Garante que não é string vazia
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