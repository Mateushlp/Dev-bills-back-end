import { TransactionType } from "@prisma/client";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import type { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../../config/prisma";
import type { GetTransactionsQuery } from "../../schemas/transaction.schema";
import type { CategorySummary } from "../category.types";
import type { TransactionSummary } from "../../types/transaction.types";

dayjs.extend(utc);

export const getTransactionnsSummary = async (
  request: FastifyRequest<{ Querystring: GetTransactionsQuery }>,
  reply: FastifyReply,
): Promise<void> => {
  const userId = request.userId;

  if (!userId) {
    reply.status(401).send({ error: "Usuário não autenticado" });
    return;
  }

  const { month, year } = request.query;

  if (!month || !year) {
    reply.status(400).send({ error: "Mês e Ano são obrigatórios" });
    return;
  }

  const startDate = dayjs.utc(`${year}-${month}-01`).startOf("month").toDate();
  const endDate = dayjs.utc(startDate).endOf("month").toDate();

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
        category: true, // <-- corrigido (camelCase, igual no schema)
      },
    });

    let totalExpenses = 0;
    let totalIncomes = 0;
    const groupeExpenses = new Map<string, CategorySummary>();

    for (const transaction of transactions) {
      if (transaction.type === TransactionType.EXPENSE) {
        const existing =
          groupeExpenses.get(transaction.categoryId) ?? {
            categoryId: transaction.categoryId,
            categoryName: transaction.category.name,   // <-- corrigido
            categoryColor: transaction.category.color, // <-- corrigido
            amount: 0,
            porcentage: 0,
          };

        existing.amount += transaction.amount;
        groupeExpenses.set(transaction.categoryId, existing);

        totalExpenses += transaction.amount;
      } else if (transaction.type === TransactionType.INCOME) {
        totalIncomes += transaction.amount;
      }
    }

    const summary: TransactionSummary = {
      totalExpenses,
      totalIncomes,
      balance: Number((totalIncomes - totalExpenses).toFixed(2)), // <-- melhor usar toFixed em vez de toExponential
      expenseCategory: Array.from(groupeExpenses.values())
        .map((entry) => ({
          ...entry,
          porcentage: totalExpenses
            ? Number.parseFloat(
                ((entry.amount / totalExpenses) * 100).toFixed(2),
              )
            : 0,
        }))
        .sort((a, b) => b.amount - a.amount),
    };

    reply.send(summary);
  } catch (err) {
    request.log.error("Erro ao trazer transações", err);
    reply.status(500).send({ error: "Erro do servidor" });
  }
};
