import { fastify, type FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller.js";
import { url } from "inspector";

const transactionRoutes = async (fastify: FastifyInstance) => {
  fastify.post("/", createTransaction);
};

fastify.route({
  method: 'GET',
  url: '/',
  schema:{
    querystring:zo {
  }
})

export default transactionRoutes;
