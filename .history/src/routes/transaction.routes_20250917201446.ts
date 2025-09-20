import type { FastifyInstance } from "fastify";

const transactionsRoutes = async (fastify:FastifyInstance)  => {

    fastify.route({
        method: "POST",
        url: "/",
        schema: {

        },
        handler:cre
    });

};

export default transactionsRoutes;