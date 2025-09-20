import Fastify from "fastify";
impor
import routes from "./routes";

const app = Fastify()

app.register(routes)

export default app