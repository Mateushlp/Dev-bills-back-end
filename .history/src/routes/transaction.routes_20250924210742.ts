import type { FastifyInstance } from "fastify";
import { zodToJsonSchema } from "zod-to-json-schema";
import createTransaction from "../controllers/transactions/createTransaction.controller";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller";
import { getTransactionnsSummary } from "../controllers/transactions/getTransactionsSummary.controller";
import { getTransactions } from "../controllers/transactions/getTransactions.controller";
import { authMiddleware } from "../middlewares/auth.middlewares";
import { getHistoricalTransactions } from "../controllers/transactions/getHistoricalTransaction.controller";
import {
  createTransactionSchema,
  deleteTransactionSchema,
  getHistoricalTransactionsSchema,
  getTransactionSchema,
  getTransactionsSummarySchema,
} from "../schemas/transaction.schema";

const transactionRoutes = async (fastify: FastifyInstance) => {
  // Aplica autenticação a todas as rotas
  fastify.addHook("preHandler", authMiddleware);

  // Criar uma nova transação
  fastify.post("/", {
    schema: {
      body: zodToJsonSchema(createTransactionSchema),
    },
    handler: createTransaction,
  });

  // Buscar transações com filtros
  fastify.get("/", {
    schema: {
      querystring: zodToJsonSchema(getTransactionSchema),
    },
    handler: getTransactions,
  });

  // Resumo das transações
  fastify.get("/summary", {
    schema: {
      querystring: zodToJsonSchema(getTransactionsSummarySchema),
    },
    handler: getTransactionnsSummary,
  });

  // Histórico de transações
  fastify.get("/historical", {
    schema: {
      querystring: zodToJsonSchema(getHistoricalTransactionsSchema),
    },
    handler: getHistoricalTransactions,
  });

  // Deletar transação por ID
  fastify.delete("/:id", {
    schema: {
      params: zodToJsonSchema(deleteTransactionSchema),
    },
    handler: deleteTransaction,
  });
};

export default transactionRoutes;
