import type { FastifyInstance } from "fastify";
import {zodToJsonSchema} from "zod-to-json-schema";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";
import {create}

const transactionRoutes = async (fastify: FastifyInstance) => {
  fastify.post("/", createTransaction);
};

export default transactionRoutes;
