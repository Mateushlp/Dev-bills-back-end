import type { FastifyInstance } from "fastify";
import { zodToJsonSchema } from "zod-to-json-schema";
import createTransaction from "../controllers/transactions/createTransaction.controller";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller";
import { getTransactionsSummary } from "../controllers/transactions/getTransactionsSummary.controller";
import { getTransactions } from "../controllers/transactions/getTransactions.controller";
import { authMiddleware } from "../middlewares/auth.middlewares";
import {
	createTransactionSchema,
	deleteTransactionSchema,
	getHistoricalTransactionsSchema,
	getTransactionSchema,
	getTransactionsSummarySchema,
} from "../schemas/transaction.schema";
import { getHistoricalTransactions } from "../controllers/transactions/getHistoricalTransaction.controller";
import z from "zod";

const transactionRoutes = async (fastify: FastifyInstance) => {
	fastify.addHook("preHandler", authMiddleware);

	// Criacao de uma nova transacao
	fastify.route({
		method: "POST",
		url: "/",
		schema: {
			body: zodToJsonSchema(createTransactionSchema),
		},
		handler: createTransaction,
	});

	// Buscar com Filtros
fastify.route({
  method: "GET",
  url: "/",
  schema: {
    querystring: zodToJsonSchema(
      getTransactionSchema.extend({
        month: z.coerce.string().optional(),
        year: z.coerce.string().optional(),
      })
    ),
  },
  handler: getTransactions,
});

	// Buscar resumo das transacoes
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

	// Historico de transacoes
	fastify.route({
  method: "GET",
  url: "/historical",
  schema: {
    querystring: {
      type: "object",
      properties: {
        month: { type: "string" }, // sempre string na query
        year: { type: "string" },
        months: { type: "string" },
      },
      required: ["month", "year"],
    },
  },
  handler: getHistoricalTransactions,
});

	// Deletar uma transacao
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
