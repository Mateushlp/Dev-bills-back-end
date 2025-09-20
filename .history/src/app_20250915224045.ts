import Fastify from "fastify";
import typ
import routes from "./routes";

const app = Fastify()

app.register(routes)

export default app