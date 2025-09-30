import type { FastifyInstance } from "fastify";
import { zodToJsonSchema } from "zod-to-json-schema";
import createTransaction from "../controllers/transactions/createTransaction.controller";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller";
import { getTransactionnsSummary } from "../controllers/transactions/getTransactionsSummary.controller";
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
  fastify.addHook("preHandler", authMiddleware);

  // Criar transação
  fastify.post("/", async (request, reply) => {
    const parsedBody = createTransactionSchema.parse(request.body);
    const result = await createTransaction(parsedBody);
    return reply.send(result);
  });

  // Listar transações
  fastify.get("/", async (request, reply) => {
    const parsedQuery = getTransactionSchema.parse(request.query);
    const month = parsedQuery.month ? Number(parsedQuery.month) : undefined;
    const year = parsedQuery.year ? Number(parsedQuery.year) : undefined;
    const result = await getTransactions({ ...parsedQuery, month, year });
    return reply.send(result);
  });

  // Resumo de transações
  fastify.get("/summary", async (request, reply) => {
    const parsedQuery = getTransactionsSummarySchema.parse(request.query);
    const month = Number(parsedQuery.month);
    const year = Number(parsedQuery.year);
    const result = await getTransactionnsSummary({ month, year });
    return reply.send(result);
  });

  // Histórico de transações
  fastify.get("/historical", async (request, reply) => {
    const parsedQuery = getHistoricalTransactionsSchema.parse(request.query);
    const result = await getHistoricalTransactions(parsedQuery);
    return reply.send(result);
  });

  // Deletar transação
  fastify.delete("/:id", async (request, reply) => {
    const parsedParams = deleteTransactionSchema.parse(request.params);
    const result = await deleteTransaction(parsedParams.id);
    return reply.send(result);
  });
};

export default transactionRoutes;
