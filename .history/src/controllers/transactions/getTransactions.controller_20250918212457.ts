import { promises } from "dns";
import type { FastifyReply, FastifyRequest } from "fastify";
import type { getTransactionsQuery } from "../../schemas/transaction.schema";
import { TransactionFilter } from "../../types/transaction.types";
import dayjs from "dayjs";
import prisma from "../../config/prisma";

export const getTransactions = async (
    request:FastifyRequest<{Querystring: getTransactionsQuery}>, 
    reply:FastifyReply
):Promise<void> =>{

     const userId = "FRf%$#@";

    if (!userId) {
        reply.status(401).send({ error: "Usuário não autenticado" });
        return;
    }
    const { month, year,categoryId, type } = request.query;
    const filters: TransactionFilter = { userId };

    if (month && year) {
        const startDate = dayjs(`${year}-${month}-01`).startOf('month').toDate();
        const endDate = dayjs(startDate).endOf('month').toDate();
        filters.date = {
            userId,
            gte: startDate,
            lte: endDate,
        };
        if (type) {
            filters.type = type;
        }
        if (categoryId) {
            filters.categoryId = categoryId;
        }

        try {
            const transactions = await prisma.transaction.findMany({
                where: filters,
               orderBy: { date: 'desc' },
                include: {
                    Category:{
                        select: {
                            color: true,
                             name: true,
                              type: true
                            }, 
                        },
                },
            });
            reply.status(200).send(transactions);
            return;
                    
        }catch (error) {
            request.log.error(`Erro ao buscar transações: ${String(error)}`);
            reply.status(500).send({ error: "Erro interno do servidor" });
            return;
        
    }
}
};