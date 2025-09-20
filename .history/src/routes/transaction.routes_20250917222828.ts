import type { FastifyInstance } from "fastify";
import {zodToJ}
import createTransaction from "../controllers/transactions/createTransaction.controller.js";

const transactionRoutes = async (fastify: FastifyInstance) => {
  fastify.post("/", createTransaction);
};

export default transactionRoutes;
