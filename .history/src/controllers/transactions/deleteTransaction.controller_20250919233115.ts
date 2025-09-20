import type { FastifyReply, FastifyRequest } from "fastify";
import type { DeleteTransactionParams } from "../../schemas/transaction.schema";
import { where } from "@tensorflow/tfjs";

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
    } catch (error) {
    
    }

}
