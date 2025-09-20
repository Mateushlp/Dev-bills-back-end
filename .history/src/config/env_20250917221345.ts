import dotenv from 'dotenv';
import{z}  from 'zod';

dotenv.config();

const envSchema = z.object({
    PORT: z.string().transform((val) => parseInt(val, 10)).default("3001"),