// routes.ts
import type { FastifyInstance } from "fastify";
import categoryRoutes from "./category.routes.js";
import transactionRoutes from "./transaction.routes.js";

export async function routes(fastify: FastifyInstance): Promise<void> {
  // Rota de health check
  fastify.get("/health", async () => ({
    status: "ok",
    message: "DevBils API rodando normalmente",
  }));

  // Rota de categorias
  fastify.register(categoryRoutes, { prefix: "/categories" });

  // Rotas de transações
  fastify.register(transactionRoutes, { prefix: "/transactions" });
}

export default routes;
