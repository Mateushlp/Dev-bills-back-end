import { FastifyReply, FastifyRequest } from "fastify";
import createTransactionSchema from "../../schemas/transaction.schema";
import prisma from "../../config/prisma";

const createTransaction = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
    // Usuário fictício (substituir pela autenticação real)
    const userId = "FRf%$#@";

    if (!userId) {
        reply.status(401).send({ error: "Usuário não autenticado" });
        return;
    }

    // Validação do corpo da requisição
    const result = createTransactionSchema.safeParse(request.body);

    if (!result.success) {
        reply.status(400).send({ error: "Dados inválidos", details: result.error.issues });
        return;
    }

    const transaction = result.data;

    try {
        // Verifica se a categoria existe e corresponde ao tipo
        const category = await prisma.category.findFirst({
            where: {
                id: transaction.category_id,
                type: transaction.type,
            },
        });

        if (!category) {
            reply.status(400).send({ error: "Categoria inválida" });
            return;
        }

        const parsedDate = new Date(transaction.date);

        // Cria a transação usando o campo correto `categoryId`
        const newTransaction = await prisma.transaction.create({
            data: {
                description: transaction.description,
                amount: transaction.amount,
                date: parsedDate,
                type: transaction.type,
                userId,
                categoryId: transaction.category_id, // ⚡ CORRIGIDO
            },
            include: {
                Category: true,
            },
        });

        reply.status(201).send(newTransaction);
    } catch (error) {
        request.log.error(`Erro ao criar transação: ${String(error)}`);
        reply.status(500).send({ error: "Erro interno do servidor" });
    }
};

export default createTransaction;


export type



