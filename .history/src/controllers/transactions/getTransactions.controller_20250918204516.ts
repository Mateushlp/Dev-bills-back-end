import { promises } from "dns";
import type { FastifyReply, FastifyRequest } from "fastify";

export const getTransactions = async (
    request:FastifyRequest<{Querystring: }>, 
    repl:FastifyReply
):Promise<void> =>{};