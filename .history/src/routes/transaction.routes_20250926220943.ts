import type { FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller";
import { getTransactionsSummary } from "../controllers/transactions/getTransactionsSummary.controller";
import { getTransactions } from "../controllers/transactions/getTransactions.controller";
import { getHistoricalTransactions } from "../controllers/transactions/getHistoricalTransaction.controller";
import { authMiddleware } from "../middlewares/auth.middlewares";

const transactionRoutes = async (fastify: FastifyInstance) => {
  fastify.addHook("preHandler", authMiddleware);

  // Criar transação
  fastify.route({
    method: "POST",
    url: "/",
    schema: {
      body: {
        type: "object",
        properties: {
          description: { type: "string" },
          amount: { type: "number" },
          date: { type: "string" }, // string ISO
          categoryId: { type: "string" },
          type: { type: "string", enum: ["income", "expense"] },
        },
        required: ["description", "amount", "date", "categoryId", "type"],
      },
    },
    handler: createTransaction,
  });

  // Buscar transações
  fastify.route({
    method: "GET",
    url: "/",
    schema: {
      querystring: {
        type: "object",
        properties: {
          month: { type: "string" },
          year: { type: "string" },
          type: { type: "string", enum: ["income", "expense"] },
          categoryId: { type: "string" },
        },
        additionalProperties: false,
      },
    },
    handler: getTransactions,
  });

  // Resumo de transações
  fastify.route({
    method: "GET",
    url: "/summary",
    schema: {
      querystring: {
        type: "object",
        properties: {
          month: { type: "string" },
          year: { type: "string" },
        },
        required: ["month", "year"],
      },
    },
    handler: getTransactionsSummary,
  });

  // Histórico de transações
  fastify.route({
    method: "GET",
    url: "/historical",
    schema: {
      querystring: {
        type: "object",
        properties: {
          month: { type: "string" },
          year: { type: "string" },
          months: { type: "string" },
        },
        required: ["month", "year"],
      },
    },
    handler: getHistoricalTransactions,
  });

  // Deletar transação
  fastify.route({
    method: "DELETE",
    url: "/:id",
    schema: {
      params: {
        type: "object",
        properties: {
          id: { type: "string" },
        },
        required: ["id"],
      },
    },
    handler: deleteTransaction,
  });
};

export default transactionRoutes;
