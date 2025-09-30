import type { FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller";
import { getTransactionsSummary } from "../controllers/transactions/getTransactionsSummary.controller";
import { getTransactions } from "../controllers/transactions/getTransactions.controller";
import { getHistoricalTransactions } from "../controllers/transactions/getHistoricalTransaction.controller";
import { authMiddleware } from "../middlewares/auth.middlewares";
import prisma from "../config/prisma";
import user from "usrer"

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
        date: { type: "string" },
        category_id: { type: "string" },
        type: { type: "string", enum: ["income", "expense"] },
      },
      required: ["description", "amount", "date", "category_id", "type"],
      additionalProperties: false,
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
        Category_id: { type: "string" },
      },
      additionalProperties: false, // evita campos extras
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

fastify.route({
  method: "GET",
  url: "/me",
  handler: async (request, reply) => {
    const userId = request.userId;
    if (!userId) return reply.code(401).send({ error: "Não autenticado" });

    // buscar usuário no DB
    const user = await prisma.user.findUnique({ where: { id: userId } });
    return user;
  },
});



};

export default transactionRoutes;
