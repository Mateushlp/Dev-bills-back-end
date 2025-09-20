import { object, z} from 'zod';
import { ObjectId } from 'mongodb';
import { TransactionType } from '@prisma/client';

const isValidObjectId=(id: string):boolean => ObjectId.isValid(id);

export const createTransactio= z.object({
    description: z.string().min(1, "Descricao obrigatoria"),
    amount: z.number().positive("Valor deve ser positivo"),
    date: z.coerce.date().refine(
        (val) => val instanceof Date && !isNaN(val.getTime()),
        { message: "Data invalida" }
    ),
    category_id: z.string().refine(isValidObjectId, {
        message: "ID de categoria invalido",
    }),
    type: z.enum([TransactionType.expense, TransactionType.income],{
        errorMap: () => ({ message: "Tipo de transacao invalido" }),
    })
    });
