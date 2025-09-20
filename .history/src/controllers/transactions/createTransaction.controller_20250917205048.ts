import { FastifyReply, FastifyRequest } from "fastify";
import createTransactionSchema from "../../schemas/transaction.schema";

const createTransaction = async (request:FastifyRequest, reply:FastifyReply):Promise<void> => {
    const userId = "FRf%$#@";

    if(!userId){
        reply.status(401).send({error: "Usuario nao autenticado"});
        return;
}

const result = createTransactionSchema.safeParse(request.body);

if(!result.success){
};

export default createTransaction;