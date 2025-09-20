import { promises } from "dns";
import type { FastifyReply, FastifyRequest } from "fastify";

export const getTransactions = async (
    request:FastifyRequest<{Querystring: getTransactionsQuery}>, 
    repl:FastifyReply
):Promise<void> =>{};