import { FastifyReply, FastifyRequest } from "fastify";
import { createTransactionSchema } from "../../schemas/transaction.schema";
import { ca, tr } from "zod/v4/locales";
import prisma from "../../config/prisma";

const createTransaction = async (request:FastifyRequest, reply:FastifyReply):Promise<void> => {
   const userId = = "FRf%$#@";

    if(!userId){
        reply.status(401).send({error: "Usuario nao autenticado"});
        return;
}

const result = createTransactionSchema.safeParse(request.body);

if(!result.success){
    reply.status(400).send({error: "Dados invalidos", details: result.error.issues});
    return;
}
const Transaction = result.data;

try{

    const category= await prisma.category.findFirst({
        where: {
            id:Transaction.category_id,
            type: Transaction.type,
        },
    });
    if(!category){
        reply.status(400).send({error: "Categoria invalida"});
        return;
    }
    const parsedDate = new Date(Transaction.date);

    const newTransaction = await prisma.transaction.create({
        data: {
            ...Transaction,
            userId,
            date: parsedDate,
        },
        include:{
            Category: true,
        },
    });
    reply.status(201).send(newTransaction);
}catch(error){
    request.log.error(`Erro ao criar transacao: ${String(error)}`);
    reply.status(500).send({error: "Erro interno do servidor"});
}

};

export default createTransaction;