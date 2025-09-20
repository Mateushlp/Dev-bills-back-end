import { FastifyReply, FastifyRequest } from "fastify";
import createTransactionSchema from "../../schemas/transaction.schema";
import { ca, tr } from "zod/v4/locales";
import prisma from "../../config/prisma";

const createTransaction = async (request:FastifyRequest, reply:FastifyReply):Promise<void> => {
    const userId = "FRf%$#@";

    if(!userId){
        reply.status(401).send({error: "Usuario nao autenticado"});
        return;
}

const result = createTransactionSchema.safeParse(request.body);

if(!result.success){
    reply.status(400).send({error: "Dados invalidos", details: result.error.issues});
    return;
}
const transaction = result.data;

try{

    const category= await prisma.category.findFirst({
        where: {
            id:transaction.category_idategory_id,
            type: transaction.type,
        },
    });
    if(!category){
        reply.status(400).send({error: "Categoria invalida"});
        return;
    }
    const parsedDate = new Date(transaction.date);

    const newTrasaction = await prisma.transaction.create({
        data: {
            ...transaction,
            userId,
            date: parsedDate,
        },
        include:{
            Category: true,
        },
    });
    reply.status(201).send(newTrasaction);
}catch(error){
    request.log.error(`Erro ao criar transacao: ${String(error)}`);
    reply.status(500).send({error: "Erro interno do servidor"});
}

};

export default createTransaction;