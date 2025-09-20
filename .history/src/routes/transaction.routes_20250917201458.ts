import { create } from "domain";
import type { FastifyInstance } from "fastify";

const transactionsRoutes = async (fastify:FastifyInstance)  => {

    fastify.route({
        method: "POST",
        url: "/",
        schema: {

        },
        handler:createTransaction
    });

};

export default transactionsRoutes;