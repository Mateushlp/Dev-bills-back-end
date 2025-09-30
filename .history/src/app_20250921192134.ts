import Fastify from "fastify";
import type { FastifyInstance } from "fastify";
import { routes } from "./routes/index.js";
import { env } from "./config/env.js";
import cors from "@fastify/cors"

const app: FastifyInstance = Fastify({
  logger: {
    level: env.NODE_ENV === "dev" ? "info" : "error",
  }
});

app.register(cors);

// ⚡ garante que JSON seja parseado corretamente
app.addContentTypeParser(
  "application/json",
  { parseAs: "string" },
  (req, body, done) => {
    try {
      const jsonString = typeof body === "string" ? body : body.toString();
      done(null, JSON.parse(jsonString));
    } catch (err) {
      done(err instanceof Error ? err : new Error(String(err)), undefined);
    }
  }
);

// registra todas as rotas com prefixo /api
app.register(routes, { prefix: "/api" });

export default app;
