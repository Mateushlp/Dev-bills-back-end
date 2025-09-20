import {z} from 'zod';


export const createTransactio= z.object({
    description: z.string().min(1, "Descricao obrigatoria"),
    amount: z.number().min(0.01, "Valor deve ser maior que zero"),


})
