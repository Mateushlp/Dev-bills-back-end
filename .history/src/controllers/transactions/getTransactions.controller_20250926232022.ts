import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import type { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../../config/prisma";
import type { GetTransactionsQuery } from "../../schemas/transaction.schema";
import type { TransactionFilter } from "../../types/transaction.types";

dayjs.extend(utc);

export const getTransactions = async (
  request: FastifyRequest<{ Querystring: GetTransactionsQuery }>,
  reply: FastifyReply,
): Promise<void> => {
 const userId = request.userId;
if (!userId) {
  reply.status(401).send({ error: "Usuário não autenticado" });
  return;
}
console.log("UserId:", userId);

  const { month, year, type, categoryId } = request.query;

  const filters: TransactionFilter = { userId };

  // Filtrar por mês/ano, se enviados
  if (month && year) {
    const startDate = dayjs.utc(`${year}-${month}-01`).startOf("month").toDate();
    const endDate = dayjs.utc(startDate).endOf("month").toDate();
    filters.date = { gte: startDate, lte: endDate };
  }
  console.log("Month:", month, "Year:", year);


  // Filtrar por tipo, se enviado
  if (type) {
    filters.type = type;
  }

  // Filtrar por categoria, se enviada
  if (categoryId) {
    filters.categoryId = categoryId;
  }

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

    // Garante que sempre retorna um array
    reply.send(transactions || []);
  } catch (err) {
    request.log.error("Erro ao buscar transações:");
    reply.status(500).send({ error: "Erro do servidor" });
  }
};
