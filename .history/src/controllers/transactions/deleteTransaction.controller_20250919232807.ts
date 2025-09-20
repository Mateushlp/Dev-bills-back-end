import type { FastifyReply, FastifyRequest } from "fastify";
import type { DeleteTransactionParams } from "../../schemas/transaction.schema";


export const deleteTransaction = async (
    request: FastifyRequest<{Params:DeleteTransactionParams}>,
    reply: FastifyReply,
):Promise<void> => {
    const userId = "FRf%$#@";

}
