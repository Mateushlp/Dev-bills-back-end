import { object, z} from 'zod';
import { ObjectId } from 'mongodb';
import { TransactionType } from '@prisma/client';
import { de } from 'zod/v4/locales';
// Removed duplicate import of createTransactionSchema


const isValidObjectId=(id: string):boolean => ObjectId.isValid(id);

export const createTransactionSchema = z.object({
    description: z.string().min(1, "Descricao obrigatoria"),
    amount: z.number().positive("Valor deve ser positivo"),
    date: z.coerce.date().refine(
        (val) => val instanceof Date && !isNaN(val.getTime()),
        { message: "Data invalida" }
    ),
    category_id:
     z.string()
     .refine(isValidObjectId, {
        message: "ID de categoria invalido",
    }),
    type: z.enum(["expense", "income"], {
        message: "Tipo de transacao invalido"
    })
    });

export const getTransactionsSchema = z.object({
    month: z.string().optional(),
    year: z.string().optional(),
    type: z.enum(["expense", "income"], {
        message: "Data Invalida"
        }).optional(),
    categoryId: z
    .string()
    .refine(isValidObjectId, {
        message: "Categoria invalida",
    })
    .optional(),
    });

    export const getTransactionsSummarySchema = z.object({
        month: z.string({message: "o mes e obrigatorio"}),
        year: z.string({message: " o ano e obrigatorio"}).optional(),
        });
    export type getTransactionsQuery = z.infer<typeof getTransactionsSchema>;
    export type getTransactionsSummaryQuery = z.infer<typeof getTransactionsSummarySchema>;

    export default createTransactionSchema;
