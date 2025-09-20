import Fastify from "fastify";
import type { FastifyInstance } from "fastify";
import { routes } from "./routes/index.js";

const app: FastifyInstance = Fastify({
  logger: true,
});

// ⚡ garante que JSON seja parseado corretamente
app.addContentTypeParser(
  "application/json",
  { parseAs: "string" },
  (req, body, done) => {
    try {
      done(null, JSON.parse(body));
    } catch (err) {
      done(err, undefined);
    }
  }
);

// registra todas as rotas com prefixo /api
app.register(routes, { prefix: "/api" });

export default app;
