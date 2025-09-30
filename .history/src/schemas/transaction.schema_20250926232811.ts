import { TransactionType } from "@prisma/client";
import { ObjectId } from "mongodb";
import { z } from "zod";

const isValidObjectId = (id: string): boolean => ObjectId.isValid(id);

// Enum do Prisma
const transactionTypeEnum = z.nativeEnum(TransactionType);

export const createTransactionSchema = z.object({
  description: z.string().min(1, { message: "Descrição obrigatória" }),
  amount: z.number().positive({ message: "Valor deve ser positivo" }),
  date: z.coerce.date(),
  categoryId: z.string().refine(isValidObjectId, { message: "Categoria inválida" }),
  type: transactionTypeEnum,
});

export const getTransactionSchema = z.object({
  month: z.coerce.string().optional(),
  year: z.coerce.string().optional(),
  type: transactionTypeEnum.optional(),
  // Você tinha categoryId e category_id. É melhor usar apenas um.
  // Se for um ObjectId opcional, você deve refinar somente se presente.
  // Use .nullable() para permitir null, ou .optional() para permitir undefined.
  // Um .optional() seguido de .refine() é o padrão para validação condicional.
  category_id: z.string().optional().refine((id) => {
    if (id === undefined) return true; // Se não estiver presente, é válido (opcional)
    return isValidObjectId(id); // Se estiver presente, deve ser um ObjectId válido
  }, { message: "Categoria inválida" }),
  // Removi category_id para evitar duplicação, a menos que você tenha um motivo específico para ele.
});

export const getTransactionsSummarySchema = z.object({
  month: z.string().min(1, { message: "O mês é obrigatório" }),
  year: z.string().min(1, { message: "O ano é obrigatório" }),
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