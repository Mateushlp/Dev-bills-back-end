import type { FastifyInstance } from "fastify";
import categoryRoutes from "./category.routes.js";
import transactionRoutes from "./transaction.routes.js";

export async function routes(fastify: FastifyInstance): Promise<void> {
  fastify.get("/health", async () => ({
    status: "ok",
    message: "devbills api rodando normalmente",
  }));

  fastify.register(categoryRoutes, { prefix: "/categories" });
  fastify.register(transactionRoutes, { prefix: "/transactions" });
}

export default routes;
