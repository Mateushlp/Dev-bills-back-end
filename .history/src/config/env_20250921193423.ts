import { exp } from '@tensorflow/tfjs';
import dotenv from 'dotenv';
import{z}  from 'zod';

dotenv.config();
FIREBASE_PROJECT_ID
  FIREBASE_PRIVATE_KEY
  FIREBASE_CLIENTE_EMAIL=firebase-adminsdk-fbsvc@devbills-2f8e9.iam.gserviceaccount.com
}

const envSchema = z.object({
    PORT: z.string().transform(Number).default(3001),
    DATABASE_URL: z.string().min(5, "Database URL is required"),
    NODE_ENV: z.enum(["dev", "test", "prod"],{
        message:"o ambiente deve ser dev, test ou prod"
    }),
});

const _env = envSchema.safeParse(process.env);

if(!_env.success){
    console.error("Invalid environment variables");
    process.exit(1);
}
export const env = _env.data;