import { FastifyReply, FastifyRequest } from "fastify";
import type { DeleteTransactionParams } from "../../schemas/transaction.schema";
import prisma from "../../config/prisma";

export const deleteTransaction = async (
  request: FastifyRequest<{ Params: DeleteTransactionParams }>,
  reply: FastifyReply
): Promise<void> => {
  const userId = request.userId;
  const { id } = request.params;

  if (!userId) return reply.status(401).send({ error: "Usuário não autenticado" });

  try {
    const transaction = await prisma.transaction.findFirst({ where: { id, userId } });
    if (!transaction) return reply.status(404).send({ error: "Transação não encontrada" });

    await prisma.transaction.delete({ where: { id } });
    reply.status(200).send({ message: "Transação deletada com sucesso" });
  } catch (error) {
    request.log.error({ message: "Erro ao deletar transação", error });
    reply.status(500).send({ error: "Erro interno do servidor" });
  }
};
