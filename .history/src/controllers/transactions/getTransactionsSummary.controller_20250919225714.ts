import type { FastifyReply, FastifyRequest } from "fastify";
import  type { getTransactionsSummaryQuery } from "../../schemas/transaction.schema";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import prisma from "../../config/prisma";
import { CategorySummary } from "../../types/category.types";
import { Transaction, TransactionType } from "@prisma/client";
import { TransactionSummary } from "../../types/transaction.types";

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
                include: {
                    Category: true,
                        
                },
            });
            let totalExpenses = 0;
            let totalIncome = 0;
            const groupedExpenses = new Map<string, CategorySummary>();

            for(const transaction of transactions) {

                if (transaction.type === TransactionType.expense ){

                    const categoryId = transaction.categoryId ?? "";
                    const existing = groupedExpenses.get(categoryId) ?? {
                        categoryId: categoryId,
                        categoryName: transaction.Category ? transaction.Category.name : "",
                        categoryColor: transaction.Category ? transaction.Category.color : "",
                        amount: 0,
                        percentage: 0,
                    };
                    existing.amount += transaction.amount;
                    groupedExpenses.set(categoryId, existing);

                    totalExpenses += transaction.amount;
                } else{
                    totalIncome += transaction.amount;
                }
            }
           const summary: TransactionSummary = {
                   totalExpenses,
                   totalIncomes: totalIncome, // usa o nome certo
                   balance: totalIncome - totalExpenses,
                   expensesByCategory: Array.from(groupedExpenses.values()).map((entry) => ({
                          ...entry,
                          percentage:Number.parseFloat(((entry.amount / totalExpenses) * 100).toFixed(2)),
           })).sort((a,b) => b.amount - a.amount),
};
            reply.status(200).send(transactions);
            return;
                    
        } catch (error) {
            request.log.error(`Erro ao buscar transações: ${String(error)}`);
            reply.status(500).send({ error: "Erro interno do servidor" });
            return;
        
    }
};