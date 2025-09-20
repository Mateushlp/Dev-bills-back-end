import { FastifyReply, FastifyRequest } from "fastify";
import createTransactionSchema from "../../schemas/transaction.schema";
import prisma from "../../config/prisma";

const createTransaction = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
  const userId = "FRf%$#@"; // Substitua pela autenticação real

  if (!userId) {
    reply.status(401).send({ error: "Usuário não autenticado" });
    return;
  }

  // Validação com Zod
  const result = createTransactionSchema.safeParse(request.body);

  if (!result.success) {
    reply.status(400).send({ error: "Dados inválidos", details: result.error.issues });
    return;
  }

  const Transaction = result.data;

  try {
    // Verifica se a categoria existe
    const category = await prisma.category.findUnique({
      where: { id: Transaction.category_id },
    });

    if (!category) {
      reply.status(400).send({ error: "Categoria inválida" });
      return;
    }

    const parsedDate = new Date(Transaction.date);

    // Cria a transação com relação ao Prisma
    const newTransaction = await prisma.transaction.create({
      data: {
        description: Transaction.description,
        amount: Transaction.amount,
        date: parsedDate,
        type: Transaction.type,
        userId,
        Category: { connect: { id: Transaction.category_id } }, // ⚡ Relacionamento correto
      },
      include: {
        category: true,
      },
    });

    reply.status(201).send(newTransaction);
  } catch (error) {
    request.log.error(`Erro ao criar transação: ${String(error)}`);
    reply.status(500).send({ error: "Erro interno do servidor" });
  }
};

export default createTransaction;
