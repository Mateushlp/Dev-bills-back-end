import { FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";
import { getTransactions } from "../controllers/transactions/getTransactions.controller.js";
import { getTransactionsSummary } from "../controllers/transactions/getTransactionsSummary.controller.js";
import { deleteTransactionSchema, getTransactionsSchema } from "../schemas/transaction.schema.js";
import { zodToJsonSchema } from "zod-to-json-schema";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller.js";

const transactionRoutes = async (fastify: FastifyInstance) => {
  // Criar nova transação
  fastify.post("/", createTransaction);

  // Listar transações
  fastify.route({
    method: "GET",
    url: "/",
    schema: {
      querystring: {
        type: "object",
        properties: zodToJsonSchema(getTransactionsSchema).properties,
        required: zodToJsonSchema(getTransactionsSchema).required,
      },
    },
    handler: getTransactions,
  });

  // Resumo de transações por mês
  fastify.route({
    method: "GET",
    url: "/summary",
    handler: getTransactionsSummary,
  });

  // Deletar transação
  fastify.route({
    method: "DELETE",
    url: "/:id",
    schema: {
      params: {
        type: "object",
        properties: zodToJsonSchema(deleteTransactionSchema).properties,
        required: zodToJsonSchema(deleteTransactionSchema).required,
      },
    },
    handler: deleteTransaction,
  });
};

export default transactionRoutes;
