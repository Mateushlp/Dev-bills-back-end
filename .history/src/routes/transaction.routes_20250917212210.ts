import { create } from "domain";
import type { FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller";
import {zodToJson}

const transactionsRoutes = async (fastify:FastifyInstance)  => {

    fastify.route({
        method: "POST",
        url: "/",
        schema: {
            

        },
        handler:createTransaction,
    });
};

export default transactionsRoutes;