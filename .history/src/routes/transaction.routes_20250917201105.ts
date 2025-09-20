import type { FastifyInstance } from "fastify";

const transactionsRoutes = async (fastify:FastifyInstance)  => {

    fastify.route({
        method: "POST',
        url: "/",
    })

};

export default transactionsRoutes;