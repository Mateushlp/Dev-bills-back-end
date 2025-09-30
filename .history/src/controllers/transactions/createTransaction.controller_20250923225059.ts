import { FastifyReply, FastifyRequest } from "fastify";
import createTransactionSchema from "../../schemas/transaction.schema";
import prisma from "../../config/prisma";

const createTransaction = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
  const userId = request.userId;

  if (!userId) {
    reply.status(401).send({ error: "Usuário não autenticado" });
    return;
  }

  const result = createTransactionSchema.safeParse(request.body);

  if (!result.success) {
    reply.status(400).send({ error: "Dados inválidos", details: result.error.issues });
    return;
  }

  const transactionData = result.data;

  try {
    const category = await prisma.category.findUnique({ where: { id: transactionData.categoryId } });
    if (!category) {
      reply.status(400).send({ error: "Categoria inválida" });
      return;
    }

    const newTransaction = await prisma.transaction.create({
      data: {
        description: transactionData.description,
        amount: transactionData.amount,
        date: new Date(transactionData.date),
        type: transactionData.type,
        userId,
        Category: { connect: { id: transactionData.categoryId } },
      },
      include: { Category: true },
    });

    reply.status(201).send(newTransaction);
  } catch (error) {
    request.log.error(`Erro ao criar transação: ${String(error)}`);
    reply.status(500).send({ error: "Erro interno do servidor" });
  }
};

export default createTransaction;
