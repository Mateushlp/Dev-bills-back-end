import Fastify from "fastify";
import cors from "@fastify/cors";
import { routes } from "./routes/index.js";
import { env } from "./config/env.js";

const app = Fastify({ logger: { level: env.NODE_ENV === "dev" ? "info" : "error" } });
app.register(cors);

app.addContentTypeParser("application/json", { parseAs: "string" }, (req, body, done) => {
  try {
    const jsonString = typeof body === "string" ? body : body.toString();
    done(null, JSON.parse(jsonString));
  } catch (err) {
    done(err instanceof Error ? err : new Error(String(err)), undefined);
  }
});

app.register(routes, { prefix: "/api" });

export default app;
