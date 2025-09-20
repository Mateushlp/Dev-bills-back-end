import { promises } from "dns";
import type { FastifyReply, FastifyRequest } from "fastify";
import { getTransactionsQuery } from "../../schemas/transaction.schema";

export const getTransactions = async (
    request:FastifyRequest<{Querystring: getTransactionsQuery}>, 
    repl:FastifyReply
):Promise<void> =>{};