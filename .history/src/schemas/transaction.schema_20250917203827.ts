import { z} from 'zod';
import { ObjectId } from 'mongodb';

const isValidObjectId=(id: string) => ObjectId.isValid(id) && (new ObjectId(id)).toString() === id;

export const createTransactio= z.object({
    description: z.string().min(1, "Descricao obrigatoria"),
    amount: z.number().positive("Valor deve ser positivo"),
    date: z.coerce.date().refine(
        (val) => val instanceof Date && !isNaN(val.getTime()),
        { message: "Data invalida" }
    ),
    category_id: z.string(),refine(),
});
