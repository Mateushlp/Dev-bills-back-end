import {z} from 'zod';


export const createTransactio= z.object({
    description: z.string().min().max(255),


})
