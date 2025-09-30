import { FastifyReply, FastifyRequest } from "fastify";
import type { GetTransactionsQuery } from "../../schemas/transaction.schema";
import prisma from "../../config/prisma";
import dayjs from "dayjs";

export const getTransactions = async (
  request: FastifyRequest<{ Querystring: GetTransactionsQuery }>,
  reply: FastifyReply
) => {
  const userId = request.userId;
  if (!userId) return reply.status(401).send({ error: "Usuário não autenticado" });

  const { month, year, categoryId, type } = request.query;
  const filters: any = { userId };

  if (month && year) {
    const startDate = dayjs(`${year}-${month}-01`).startOf("month").toDate();
    const endDate = dayjs(startDate).endOf("month").toDate();
    filters.date = { gte: startDate, lte: endDate };
  }
  if (type) filters.type = type;
  if (categoryId) filters.categoryId = categoryId;

  try {
    const transactions = await prisma.transaction.findMany({
      where: filters,
      orderBy: { date: "desc" },
      include: { Category: { select: { name: true, color: true, type: true } } },
    });
    reply.status(200).send(transactions);
  } catch (error) {
    request.log.error(`Erro ao buscar transações: ${String(error)}`);
    reply.status(500).send({ error: "Erro interno do servidor" });
  }
};
