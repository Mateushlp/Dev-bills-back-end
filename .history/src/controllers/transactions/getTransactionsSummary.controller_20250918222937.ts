import type { FastifyReply, FastifyRequest } from "fastify";
import  type { getTransactionsSummaryQuery } from "../../schemas/transaction.schema";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import prisma from "../../config/prisma";

dayjs.extend(utc);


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

     const startDate = dayjs(`${year}-${month}-01`).startOf('month').toDate();
            const endDate = dayjs(startDate).endOf('month').toDate();


               try {
            const transactions = await prisma.transaction.findMany({
                where: {
                    userId,
                    date: {
                        gte: startDate,
                        lte: endDate,
                    },
                },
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
};