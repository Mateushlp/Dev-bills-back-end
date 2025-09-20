import { type FastifyInstance } from "fastify";


const categoryRoutes = async (fastify:FastifyInstance):Promise<void> => {

    fastify.get("/categories", async (request, reply) => {
        try{
            const categories = await fastify.prisma.category.findMany({
                orderBy: { name: 'asc' },
            });
}

export default categoryRoutes;