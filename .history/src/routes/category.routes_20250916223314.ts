import { type FastifyInstance } from "fastify";
import { get } from "http";


const categoryRoutes = async (fastify:FastifyInstance):Promise<void> => {

    fastify.get("/",getCategories);
}

export default categoryRoutes;