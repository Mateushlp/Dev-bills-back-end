import { FastifyReply, FastifyRequest } from "fastify";
import { TransactionType } from "@prisma/client";
import prisma from "../../config/prisma";
import dayjs from "dayjs";
import type { TransactionSummary, CategorySummary } from "../../types/transaction.types";

export const getTransactionsSummary = async (
  request: FastifyRequest<{ Querystring: { month: string; year: string } }>,
  reply: FastifyReply
) => {
  const userId = request.userId;
  if (!userId) return reply.status(401).send({ error: "Usuário não autenticado" });

  const { month, year } = request.query;
  if (!month || !year) return reply.status(400).send({ error: "Mês e ano são obrigatórios" });

  const startDate = dayjs(`${year}-${month}-01`).startOf("month").toDate();
  const endDate = dayjs(startDate).endOf("month").toDate();

  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId, date: { gte: startDate, lte: endDate } },
      include: { Category: true },
    });

    let totalExpenses = 0;
    let totalIncome = 0;
    const groupedExpenses = new Map<string, CategorySummary>();

    for (const tx of transactions) {
      if (tx.type === TransactionType.expense) {
        const categoryId = tx.categoryId ?? "";
        const existing = groupedExpenses.get(categoryId) ?? {
          categoryId,
          categoryName: tx.Category?.name ?? "",
          categoryColor: tx.Category?.color ?? "",
          amount: 0,
          percentage: 0,
        };
        existing.amount += tx.amount;
        groupedExpenses.set(categoryId, existing);
        totalExpenses += tx.amount;
      } else {
        totalIncome += tx.amount;
      }
    }

    const summary: TransactionSummary = {
      totalExpenses,
      totalIncomes: totalIncome,
      balance: Number((totalIncome - totalExpenses).toFixed(2)),
      expensesByCategory: Array.from(groupedExpenses.values())
        .map((entry) => ({
          ...entry,
          percentage: totalExpenses ? Number(((entry.amount / totalExpenses) * 100).toFixed(2)) : 0,
        }))
        .sort((a, b) => b.amount - a.amount),
    };

    reply.status(200).send(summary);
  } catch (err) {
    request.log.error(`Erro ao buscar resumo: ${String(err)}`);
    reply.status(500).send({ error: "Erro interno do servidor" });
  }
};
