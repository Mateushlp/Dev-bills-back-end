import { create } from "domain";
import type { FastifyInstance } from "fastify";
import createTransaction from "../controllers/transactions/createTransaction.controller";
import { zodToJsonSchema } from "zod-to-json-schema";
import { createTransactionSchema } from "../schemas/createTransaction.schema";

const transactionsRoutes = async (fastify:FastifyInstance)  => {

    fastify.route({
        method: "POST",
        url: "/",
        schema: {
            body: zodToJsonSchema(createTransactionSchema),

        },
        handler:createTransaction,
    });
};

export default transactionsRoutes;