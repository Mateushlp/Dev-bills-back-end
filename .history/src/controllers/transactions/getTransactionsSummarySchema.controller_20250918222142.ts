import type { FastifyRequest } from "fastify";
import  type { getTransactionsSummaryQuery } from "../../schemas/transaction.schema";



export const getTransactionsSummarySchema = async (
    request: FastifyRequest<{Querystring:getTransactionsSummaryQuery}>
    reply:Fastify
):Promise<void> => {};