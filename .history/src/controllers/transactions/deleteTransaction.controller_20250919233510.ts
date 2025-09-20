import type { FastifyReply, FastifyRequest } from "fastify";
import type { DeleteTransactionParams } from "../../schemas/transaction.schema";
import { where } from "@tensorflow/tfjs";
import prisma from "../../config/prisma";

export const deleteTransaction = async (
    request: FastifyRequest<{Params:DeleteTransactionParams}>,
    reply: FastifyReply,
):Promise<void> => {
    const userId = "FRf%$#@";
    const { id } = request.params;

    if (!userId) {
        reply.status(401).send({ error: "Usuário não autenticado" });
        return;
    }

    try{

        const transaction = await prisma.transaction.findFirst({
            where: {
                id,
                userId,
            },
        });

        if (!transaction) {
            reply.status(404).send({ error: "Id da transação não invalido" });
            return;
        }

        await prisma.transaction.delete({
            where: {
                id,
                
            },
            });
                reply.status(204).send({message: "Transação deletada com sucesso"});
    } catch (error) {
    request.log.error({ message: "Erro ao deletar transação", error });
    reply.status(500).send({ error: "Erro interno do servidor, falha ao deleta transaçao" });
    return;
    }

}
