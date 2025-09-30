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
  // Aplica autenticação em todas as rotas
  fastify.addHook("preHandler", authMiddleware);

  // === Criar nova transação ===
  fastify.post("/", {
    schema: {
      body: zodToJsonSchema(createTransactionSchema, { target: "fastify" }),
    },
    handler: createTransaction,
  });

  // === Buscar transações com filtros ===
  fastify.get("/", {
    schema: {
      querystring: zodToJsonSchema(getTransactionSchema, { target: "fastify" }),
    },
    handler: (request, reply) => {
      // Converte month e year de string para number se existirem
      if (request.query.month) request.query.month = Number(request.query.month);
      if (request.query.year) request.query.year = Number(request.query.year);
      return getTransactions(request, reply);
    },
  });

  // === Resumo de transações ===
  fastify.get("/summary", {
    schema: {
      querystring: zodToJsonSchema(getTransactionsSummarySchema, { target: "fastify" }),
    },
    handler: (request, reply) => {
      request.query.month = Number(request.query.month);
      request.query.year = Number(request.query.year);
      return getTransactionnsSummary(request, reply);
    },
  });

  // === Histórico de transações ===
  fastify.get("/historical", {
    schema: {
      querystring: zodToJsonSchema(getHistoricalTransactionsSchema, { target: "fastify" }),
    },
    handler: (request, reply) => {
      // Converte month, year e months para número
      request.query.month = Number(request.query.month);
      request.query.year = Number(request.query.year);
      if (request.query.months) request.query.months = Number(request.query.months);
      return getHistoricalTransactions(request, reply);
    },
  });

  // === Deletar transação por ID ===
  fastify.delete("/:id", {
    schema: {
      params: zodToJsonSchema(deleteTransactionSchema, { target: "fastify" }),
    },
    handler: deleteTransaction,
  });
};

export default transactionRoutes;
