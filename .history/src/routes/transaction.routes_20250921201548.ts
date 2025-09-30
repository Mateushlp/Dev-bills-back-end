import { FastifyInstance, FastifyRequest } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";
import { getTransactions } from "../controllers/transactions/getTransactions.controller.js";
import { getTransactionsSummary } from "../controllers/transactions/getTransactionsSummary.controller.js";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller.js";
import { deleteTransactionSchema, getTransactionsSchema } from "../schemas/transaction.schema.js";
import { zodToJsonSchema } from "zod-to-json-schema";
import { z } from "zod";
import { authMiddleware } from "../middlewares/auth.middlewares.js";

// tipagem do query a partir do schema
export type GetTransactionsQuery = z.infer<typeof getTransactionsSchema>;

const transactionRoutes = async (fastify: FastifyInstance) => {

fastify.addHook('preHandler', authMiddleware);


  fastify.post("/", createTransaction);

  fastify.route({
    method: "GET",
    url: "/",
    handler: async (
      request: FastifyRequest<{ Querystring: GetTransactionsQuery }>,
      reply
    ) => {
      const parseResult = getTransactionsSchema.safeParse(request.query);

      if (!parseResult.success) {
        return reply.status(400).send({
          error: "Validation error",
          details: parseResult.error,
        });
      }

      return getTransactions(request, reply);
    },
  });

  fastify.route({
    method: "GET",
    url: "/summary",
    handler: getTransactionsSummary,
  });

  fastify.route({
    method: "DELETE",
    url: "/:id",
    schema: {
      params: {
        type: "object",
        properties: {
          id: { type: "string" }, // garante que o :id é string
        },
        required: ["id"],
      },
    },
    handler: deleteTransaction,
  });
};

export default transactionRoutes;
