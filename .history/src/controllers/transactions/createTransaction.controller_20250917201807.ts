import { FastifyReply, FastifyRequest } from "fastify";

const createTransaction = async (request:FastifyRequest, reply:FastifyReply):Promise<void> => {
    const userId = "FRf%$#@"; //tentar pegar o id do usuario logado
}

export default createTransaction;