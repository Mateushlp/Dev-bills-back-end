import type { FastifyReply, FastifyRequest } from "fastify";
import  type { getTransactionsSummaryQuery } from "../../schemas/transaction.schema";



export const getTransactionsSummary = async (
    request: FastifyRequest<{Querystring:getTransactionsSummaryQuery}>,
    reply:FastifyReply,
):Promise<void> => {

    
    
};