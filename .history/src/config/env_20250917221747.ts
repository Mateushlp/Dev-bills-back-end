import dotenv from 'dotenv';
import{z}  from 'zod';

dotenv.config();

const envSchema = z.object({
    PORT: z.string().transform(Number).default(3001),
    DATABASE_URL: z.string().min(5, "Database URL is required"),
});

const _env = envSchema.safeParse(process.env);

if(!_env.success === false){
    console.error("Invalid environment variables", _env.error.format());
    throw new Error("Invalid environment variables");
}