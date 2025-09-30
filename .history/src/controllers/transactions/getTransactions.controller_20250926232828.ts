import dayjs from "dayjs";
import type { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../../config/prisma";
import type { GetTransactionsQuery } from "../../schemas/transaction.schema";
import type { TransactionFilter } from "../../types/transaction.types";

export const getTransactions = async (
  request: FastifyRequest<{ Querystring: GetTransactionsQuery }>,
  reply: FastifyReply
): Promise<void> => {
  const userId = request.userId;

  if (!userId) {
    reply.status(401).send({ error: "Usuário não autenticado" });
    return;
  }

  const { month, year, type, category_id } = request.query;

  const filters: TransactionFilter = { userId };

  // Filtrar por mês e ano, se fornecidos
  if (month && year) {
    const startDate = dayjs(`${year}-${month}-01`).startOf("month").toDate();
    const endDate = dayjs(startDate).endOf("month").toDate();
    filters.date = { gte: startDate, lte: endDate };
  }

  // Filtrar por tipo, se fornecido
  if (type) filters.type = type;

  // Filtrar por categoria, se fornecida
  if (category_id) filters.categoryId = category_id;

  // Log para debug
  console.log("UserId:", userId);
  console.log("Applied Filters:", filters);

  try {
    const transactions = await prisma.transaction.findMany({
      where: filters,
      orderBy: { date: "desc" },
      include: {
        Category: {
          select: {
            name: true,
            color: true,
            type: true,
          },
        },
      },
    });

    // Sempre retorna um array
    console.log("Transactions found:", transactions.length);
    reply.send(transactions || []);
  } catch (err) {
    console.error("Erro ao buscar transações:", err);
    reply.status(500).send({ error: "Erro do servidor" });
  }
};
