import type { FastifyInstance } from "fastify";
import { authMiddleware } from "../middlewares/auth.middlewares";

// Controllers
import createTransaction from "../controllers/transactions/createTransaction.controller";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller";
import getTransactionsSummary from "../controllers/transactions/getTransactionsSummary.controller";
import { getTransactions } from "../controllers/transactions/getTransactions.controller";
import { getHistoricalTransactions } from "../controllers/transactions/getHistoricalTransaction.controller";

import { getTransactions } from "../controllers/transactions/getTransactions.controller";
import { getHistoricalTransactions } from "../controllers/transactions/getHistoricalTransaction.controller";
import { authMiddleware } from "../middlewares/auth.middlewares";
import {
  createTransactionSchema,
  deleteTransactionSchema,
  getHistoricalTransactionsSchema,
  getTransactionSchema,
  getTransactionsSummarySchema,
} from "../schemas/transaction.schema";

const transactionRoutes = async (fastify: FastifyInstance) => {
  // Middleware de autenticação
  fastify.addHook("preHandler", authMiddleware);

  // Criar transação
  fastify.post("/", async (request: FastifyRequest, reply: FastifyReply) => {
    const parsedBody = createTransactionSchema.parse(request.body);
    const result = await createTransaction(request, reply, parsedBody);
    return result;
  });

  // Buscar transações com filtros
  fastify.get("/", async (request: FastifyRequest, reply: FastifyReply) => {
    const parsedQuery = getTransactionSchema.parse(request.query);
    const result = await getTransactions(request, reply, parsedQuery);
    return result;
  });

  // Resumo das transações
  fastify.get("/summary", async (request: FastifyRequest, reply: FastifyReply) => {
    const parsedQuery = getTransactionsSummarySchema.parse(request.query);
    const month = Number(parsedQuery.month);
    const year = Number(parsedQuery.year);
    const result = await getTransactionnsSummary({ month, year }, reply);
    return result;
  });

  // Histórico de transações
  fastify.get("/historical", async (request: FastifyRequest, reply: FastifyReply) => {
    const parsedQuery = getHistoricalTransactionsSchema.parse(request.query);
    const result = await getHistoricalTransactions(request, reply, parsedQuery);
    return result;
  });

  // Deletar transação
  fastify.delete("/:id", async (request: FastifyRequest, reply: FastifyReply) => {
    const parsedParams = deleteTransactionSchema.parse(request.params);
    const result = await deleteTransaction(request, reply, parsedParams.id);
    return result;
  });
};

export default transactionRoutes;
