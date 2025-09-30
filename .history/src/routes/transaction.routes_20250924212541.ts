import { FastifyInstance } from "fastify";
import { z } from "zod";
import  createTransaction from "../controllers/transactions/createTransaction.controller"
import {deleteTransaction} from "../controllers/transactions/deleteTransaction.controller"
import  {getTransactions} from "../controllers/transactions/getTransactions.controller"
import   {getTransactionnsSummary}  from "../controllers/transactions/getTransactionsSummary.controller"


// ✅ Função para validar ObjectId do MongoDB
import { ObjectId } from "mongodb";
const isValidObjectId = (id: string) => ObjectId.isValid(id);

// ------------------ Schemas ------------------

// Body para criar transação
export const createTransactionSchema = z.object({
  description: z.string().min(1, "Descrição obrigatória"),
  amount: z.number().positive("Valor deve ser positivo"),
  date: z.string().refine((val) => !isNaN(new Date(val).getTime()), "Data inválida"),
  categoryId: z.string().refine(isValidObjectId, "Categoria inválida"),
  type: z.enum(["expense", "income"], "Tipo de transação inválido"),
});

// Query para listar transações
export const getTransactionsSchema = z.object({
  month: z.string().optional(), // query strings sempre chegam como string
  year: z.string().optional(),
  type: z.enum(["expense", "income"]).optional(),
  categoryId: z.string().optional(),
});

// Query para summary
export const getTransactionsSummarySchema = z.object({
  month: z.string().min(1, "O mês é obrigatório"),
  year: z.string().min(1, "O ano é obrigatório"),
});

// Params para deletar transação
export const deleteTransactionSchema = z.object({
  id: z.string().refine(isValidObjectId, "ID inválido"),
});

// ------------------ Rotas ------------------

export default async function transactionRoutes(app: FastifyInstance) {
  // Criar transação
  app.post("/transactions", async (request, reply) => {
    const parsedBody = createTransactionSchema.parse(request.body);
    const result = await createTransaction(parsedBody);
    return reply.send(result);
  });

  // Listar transações
  app.get("/transactions", async (request, reply) => {
    const parsedQuery = getTransactionsSchema.parse(request.query);

    // Coerção interna
    const month = parsedQuery.month ? Number(parsedQuery.month) : undefined;
    const year = parsedQuery.year ? Number(parsedQuery.year) : undefined;

    const result = await getTransactions({ ...parsedQuery, month, year });
    return reply.send(result);
  });

  // Summary
  app.get("/transactions/summary", async (request, reply) => {
    const parsedQuery = getTransactionsSummarySchema.parse(request.query);

    const month = Number(parsedQuery.month);
    const year = Number(parsedQuery.year);

    const result = await getTransactionnsSummary({ month, year });
    return reply.send(result);
  });

  // Deletar transação
  app.delete("/transactions/:id", async (request, reply) => {
    const parsedParams = deleteTransactionSchema.parse(request.params);
    const result = await deleteTransaction(parsedParams.id);
    return reply.send(result);
  });
}
