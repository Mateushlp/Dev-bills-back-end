import { fastify, type FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";
import { url } from "inspector";
import zodToJsonSchema from "zod-to-json-schema";
import { getTransactionsSchema } from "../schemas/transaction.schema.js";
import { getTransactions } from "../controllers/transactions/getTransactions.controller.js";
import { getTransactionsSummary } from "../controllers/transactions/getTransactionsSummarySchema.controller.js";

const transactionRoutes = async (fastify: FastifyInstance) => {
  fastify.post("/", createTransaction);

  fastify.route({
    method: 'GET',
    url: '/',
    schema: {
      querystring: zodToJsonSchema(getTransactionsSchema)
    },
    handler: getTransactions,
  });

  fastify.route({
    method: 'GET',
    url: '/summary',
    schema: {
      querystring: zodToJsonSchema(getTransactionsSchema)
    },
    handler: getTransactionsSummary,

  })

};

export default transactionRoutes;
