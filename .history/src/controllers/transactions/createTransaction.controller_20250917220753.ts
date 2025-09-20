import { FastifyReply, FastifyRequest } from "fastify";
import createTransactionSchema from "../../schemas/transaction.schema.js";
import prisma from "../../config/prisma.js";

const createTransaction = async (request: FastifyRequest, reply: FastifyReply) => {
  const userId = "FRf%$#@";

  if (!userId) {
    reply.status(401).send({ error: "Usuario nao autenticado" });
    return;
  }

  // 🔹 Força o tipo para any
  const result = createTransactionSchema.safeParse(request.body as any);

  if (!result.success) {
    reply.status(400).send({ error: "Dados invalidos", details: result.error.issues });
    return;
  }

  const transaction = result.data;

  try {
    const category = await prisma.category.findFirst({
      where: {
        id: transaction.category_id,
        type: transaction.type,
      },
    });

    if (!category) {
      reply.status(400).send({ error: "Categoria invalida" });
      return;
    }

    const newTransaction = await prisma.transaction.create({
      data: {
        ...transaction,
        userId,
        date: new Date(transaction.date),
      },
      include: {
        Category: true,
      },
    });

    reply.status(201).send(newTransaction);
  } catch (error) {
    request.log.error(`Erro ao criar transacao: ${String(error)}`);
    reply.status(500).send({ error: "Erro interno do servidor" });
  }
};

export default createTransaction;
