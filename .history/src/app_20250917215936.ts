import Fastify from "fastify";
import type { FastifyInstance } from "fastify";
import { routes } from "./routes/index.js";

const app: FastifyInstance = Fastify({
  logger: true, // habilita logs detalhados
});

// ⚡ Parser para garantir que JSON seja convertido em objeto automaticamente
app.addContentTypeParser(
  "application/json",
  { parseAs: "string" },
  app.getDefaultJsonParser("ignore", "ignore")
);

// registra todas as rotas com prefixo /api
app.register(routes, { prefix: "/api" });

export default app;
