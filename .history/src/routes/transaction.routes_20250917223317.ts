import { fastify, type FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";

const transactionRoutes = async (fastify: FastifyInstance) => {
  fastify.post("/", createTransaction);
};

fastify.route({
  method: 'GET',
  url
})

export default transactionRoutes;
