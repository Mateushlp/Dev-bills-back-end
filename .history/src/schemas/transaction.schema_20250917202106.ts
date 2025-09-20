import {z} from 'zod';


export const createTransactio= z.object({
    description: z.string().min(3).max(255),


})
