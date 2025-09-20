import type { FastifyInstance } from "fastify";

const transactionsRoutes = async (fastify:FastifyInstance)  => {

    fastify.route({
        method: 'GET',
    })

};

export default transactionsRoutes;