import {z} from 'zod';


export const createTransactio= z.object({
    description: z.string().min(1, "Descriçao obrigatorio").max(255),


})
