import { type FastifyInstance } from "fastify";


const categoryRoutes = async (fastify:FastifyInstance):Promise<void> => {

    fastify.get("/categories", async (request, reply) => {
}

export default categoryRoutes;