import Fastify from "fastify";
import type { FastifyInstance } from "fastify";
import { routes } from "./routes/index.js";

const app: FastifyInstance = Fastify({
  logger: true,
});

// Não precisa do addContentTypeParser
app.register(routes, { prefix: "/api" });

export default app;
