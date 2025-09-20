import type { FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";

const transactionRoutes = async (fastify: FastifyInstance) => {
  fastify.post("/", createTransaction);
};

fasti

export default transactionRoutes;
