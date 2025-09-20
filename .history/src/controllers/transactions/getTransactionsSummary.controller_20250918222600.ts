import type { FastifyReply, FastifyRequest } from "fastify";
import  type { getTransactionsSummaryQuery } from "../../schemas/transaction.schema";



export const getTransactionsSummary = async (
    request: FastifyRequest<{Querystring:getTransactionsSummaryQuery}>,
    reply:FastifyReply,
):Promise<void> => {

       const userId = "FRf%$#@";

    if (!userId) {
        reply.status(401).send({ error: "Usuário não autenticado" });
        return;
    }

    const { month, year } = request.query;

    if (!month || !year) {
        reply.status(400).send({ error: "Mês e ano são obrigatórios" });
        return;
    }


    
};