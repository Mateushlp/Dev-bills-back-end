import { FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";
import { getTransactions } from "../controllers/transactions/getTransactions.controller.js";
import { getTransactionsSummary } from "../controllers/transactions/getTransactionsSummary.controller.js";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller.js";
import { deleteTransactionSchema, getTransactionsSchema } from "../schemas/transaction.schema.js";
import { zodToJsonSchema } from "zod-to-json-schema";

const transactionRoutes = async (fastify: FastifyInstance) => {
  fastify.post("/", createTransaction);

fastify.route({
  method: "GET",
  url: "/",
  schema: { querystring: zodToJsonSchema(getTransactionsSchema) }, // sem .properties
  handler: getTransactions,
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
