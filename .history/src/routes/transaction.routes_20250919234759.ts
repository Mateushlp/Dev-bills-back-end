import { FastifyInstance } from "fastify";
import { zodToJsonSchema } from "zod-to-json-schema";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";
import { getTransactions } from "../controllers/transactions/getTransactions.controller.js";
import { getTransactionsSummary } from "../controllers/transactions/getTransactionsSummary.controller.js";
import { deleteTransaction } from "../controllers/transactions/deleteTransaction.controller.js";
import createTransactionSchema, {
  getTransactionsSchema,
  getTransactionsSummarySchema,
  deleteTransactionSchema,
} from "../schemas/transaction.schema.js";

const transactionRoutes = async (fastify: FastifyInstance) => {
  // Criar nova transação
  fastify.post("/", {
    schema: {
      body: zodToJsonSchema(createTransactionSchema),
    },
    handler: createTransaction,
  });

  // Listar transações
  fastify.get("/", {
    schema: {
      querystring: zodToJsonSchema(getTransactionsSchema),
    },
    handler: getTransactions,
  });

  // Resumo de transações por mês
  fastify.get("/summary", {
    schema: {
      querystring: zodToJsonSchema(getTransactionsSummarySchema),
    },
    handler: getTransactionsSummary,
  });

  // Deletar transação
  fastify.delete("/:id", {
    schema: {
      params: zodToJsonSchema(deleteTransactionSchema),
    },
    handler: deleteTransaction,
  });
};

export default transactionRoutes;
