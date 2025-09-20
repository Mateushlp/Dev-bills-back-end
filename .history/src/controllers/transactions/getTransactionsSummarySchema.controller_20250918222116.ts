import ty{ FastifyRequest } from "fastify";
import { getTransactionsSummaryQuery } from "../../schemas/transaction.schema";



export const getTransactionsSummarySchema = async (
    request: FastifyRequest<{Querystring:getTransactionsSummaryQuery}>
):Promise<void> => {};