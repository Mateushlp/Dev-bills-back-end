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
  // Aplica middleware de autenticação em todas as rotas
  fastify.addHook("preHandler", authMiddleware);

  // Criar nova transação
  fastify.post(
    "/",
    {
      schema: {
        body: zodToJsonSchema(createTransactionSchema),
      },
    },
    createTransaction
  );

  // Buscar transações com filtros
  fastify.get(
    "/",
    {
      schema: {
        querystring: zodToJsonSchema(getTransactionSchema),
      },
    },
    getTransactions
  );

  // Buscar resumo de transações
  fastify.get(
    "/summary",
    {
      schema: {
        querystring: zodToJsonSchema(getTransactionsSummarySchema),
      },
    },
    getTransactionnsSummary
  );

  // Histórico de transações
  fastify.get(
    "/historical",
    {
      schema: {
        querystring: zodToJsonSchema(getHistoricalTransactionsSchema),
      },
    },
    getHistoricalTransactions
  );

  // Deletar transação
  fastify.delete(
    "/:id",
    {
      schema: {
        params: zodToJsonSchema(deleteTransactionSchema),
      },
    },
    deleteTransaction
  );
};

export default transactionRoutes;
