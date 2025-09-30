import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import type { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../../config/prisma";
import type { GetTransactionsQuery } from "../../schemas/transaction.schema";
import type { TransactionFilter } from "../../types/transaction.types";
import { TransactionType } from "@prisma/client";

dayjs.extend(utc);

export const getTransactionsSummary = async (
  request: FastifyRequest<{ Querystring: GetTransactionsQuery }>,
  reply: FastifyReply
): Promise<void> => {
  const userId = request.userId;

  if (!userId) {
    reply.status(401).send({ error: "Usuário não autenticado" });
    return;
  }

  const { month, year, type, categoryId } = request.query;
  const filters: TransactionFilter = { userId };

  if (month && year) {
    const startDate = dayjs.utc(`${year}-${month}-01`).startOf("month").toDate();
    const endDate = dayjs.utc(startDate).endOf("month").toDate();
    filters.date = { gte: startDate, lte: endDate };
  }

  if (type) filters.type = type;
  if (categoryId) filters.categoryId = categoryId;

  try {
    const transactions = await prisma.transaction.findMany({
      where: filters,
      include: {
        Category: {
          select: { name: true, color: true, type: true },
        },
      },
    });

    // Calcula totais
    const totalIncomes = transactions
      .filter((t) => t.type === TransactionType.INCOME)
      .reduce((acc, t) => acc + (t.amount ?? 0), 0);

    const totalExpenses = transactions
      .filter((t) => t.type === TransactionType.EXPENSE)
      .reduce((acc, t) => acc + (t.amount ?? 0), 0);

    const balance = totalIncomes - totalExpenses;

    // Agrupa despesas por categoria
    const expenseCategoryMap: Record<
      string,
      { categoryName: string; amount: number; categoryColor: string }
    > = {};

    transactions
      .filter(
        (t) =>
          t.type === TransactionType.EXPENSE &&
          t.Category !== null &&
          t.categoryId !== null
      )
      .forEach((t) => {
        const key = t.categoryId!;
        if (!expenseCategoryMap[key]) {
          expenseCategoryMap[key] = {
            categoryName: t.Category!.name,
            categoryColor: t.Category!.color ?? "#8884d8",
            amount: 0,
          };
        }
        expenseCategoryMap[key].amount += t.amount ?? 0;
      });

    const expenseCategory = Object.values(expenseCategoryMap);

    reply.send({
      totalIncomes,
      totalExpenses,
      balance,
      expenseCategory,
    });
  } catch (err) {
    request.log.error("Erro ao trazer resumo das transações", err);
    reply.status(500).send({ error: "Erro do servidor" });
  }
};

export default getTransactionsSummary;
