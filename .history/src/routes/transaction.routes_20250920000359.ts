// transaction.routes.ts
import { FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";
import { getTransactions } from "../controllers/transactions/getTransactions.controller.js";
import { getTransactionsSummary } from "../controllers/transactions/getTransactionsSummary.controller.js";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller.js";
import { getTransactionsSchema, deleteTransactionSchema, getTransactionsSummarySchema } from "../schemas/transaction.schema.js";
import { zodToJsonSchema } from "zod-to-json-schema";

const transactionRoutes = async (fastify: FastifyInstance) => {
  // Criar nova transação
  fastify.post("/", createTransaction);

  // Listar transações
  fastify.route({
    method: "GET",
    url: "/",
    schema: {
      querystring: zodToJsonSchema(getTransactionsSchema, { target: "jsonSchema7" }),
    },
    handler: getTransactions,
  });

  // Resumo de transações por mês
  fastify.route({
    method: "GET",
    url: "/summary",
    schema: {
      querystring: zodToJsonSchema(getTransactionsSummarySchema, { target: "jsonSchema7" }),
    },
    handler: getTransactionsSummary,
  });

  // Deletar transação pelo ID
  fastify.route({
    method: "DELETE",
    url: "/:id",
    schema: {
      params: zodToJsonSchema(deleteTransactionSchema, { target: "jsonSchema7" }),
    },
    handler: deleteTransaction,
  });
};

export default transactionRoutes;
