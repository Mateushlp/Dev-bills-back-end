import { fastify, type FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";
import { url } from "inspector";
import zodToJsonSchema from "zod-to-json-schema";
import { getTransactionsSchema } from "../schemas/transaction.schema.js";

const transactionRoutes = async (fastify: FastifyInstance) => {
  fastify.post("/", createTransaction);

  fastify.route({
    method: 'GET',
    url: '/',
    schema: {
      querystring: zodToJsonSchema(getTransactionsSchema)
    },
    handler: getTransactions
  });
};

export default transactionRoutes;
