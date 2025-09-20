import { FastifyReply, FastifyRequest } from "fastify";

const createTransaction = async (request:FastifyRequest, reply:FastifyReply):Promise<void> => {
    const userId = "FRf%$#@";

    if(!userId){
        reply.status(401).send({message:"Unauthorized"});
}

export default createTransaction;