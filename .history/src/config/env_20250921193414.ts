import { exp } from '@tensorflow/tfjs';
import dotenv from 'dotenv';
import{z}  from 'zod';

dotenv.config();
FIREBASE_PROJECT_ID=devbills-2f8e9
  FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDEUtLvH+0xod5C\ncmi0cfZpfrYT8K80F+rjWcDSAmnE/mzA/lHGMUkfxmC/7AKGcoPx6Sxvy3BVTHNT\nNMF5eVZsDJzPDqMe+XHJyRmkwAE8sXvrIYPYYVihKH0Yl8sp0bkbNxExZNzP1Cbs\nnKCTSw2QaGWX0KhsDE7ObIieAWPiNWTEDoKP92TnhQNbkD4ZQ/7A4vFowNS9fNvx\nPESweim3HR4/svUg7uwONwLKuXPFgjwTWkSQPwP5BdHQ7d/xf7tuCbi4twzA2bb6\n9aBk9L65MA7cC3xVg+RBtwAYPWzTSuUJNLi/VMrKWoJgLCLPG3Wgd3Fs3s9tAo3v\nAtcCBDEFAgMBAAECggEAMDYesrZma0/S4wJxkA6Ecre5QwBSJjrRZe9+mJQbIVNR\npbtOnZsw1+rBi6ALprSsjlWyoemVtnzFvWMxOAGCJZqbT4XKrSqYtPL7pye3pg33\n3nAmjpapSzpELivoqmZkTLijMjwQtcDlpil4jXNa62GXwUZudco3+B1TF2pD+yKv\ndlImr9Pz6OXG0snACrDP2fnCMk+3J07bDiVnM5GZm+2JKivEJ68CEvuLlbJcdMkW\nGkaTrrl0WNrJoHvz20Okk7PTPcfu4ivM50daaqu4rE1tmBSv5oofpb1Er/Izc7+R\nz7IfpckIPtnfbAxIejoyWXTiJWZaPMDj4x6INJlcKQKBgQDg2XS9Gh9XejFUGFvx\nqifnnR8qz5DpyPa1Vw4XMnjKcc1VjEVtiC0VULmI6CcyIPinicXHX4on33I9ya90\nwxa3vNCUKT5iIdh1oRw2Ox7baU6Mw4bKtwLzsvL3D3dJ6/oo71STEhVYg5jMkyJ6\nFqa30yemhZFMQE8SVnKubinN4wKBgQDfhanyuw8gBjGeAsYNkHfUq2wIUrj6JUL0\nq+y/oEmBaekKyAcmYnctZjN4Rk5lip31UrEOz1cfD8KO+0nt+jZ/bIAid4+f/m7u\nA+sDHtNy4ljG8nckSS44/495J/fu9B6q/1ALVkKQRysaRJiWQsTGJH3lZjqnK2D7\nMrkEa3059wKBgCD9xzM38gFT3IkKSfNblB9X3orZidnDsu9IprignziVGhvDSSyZ\nHoRSI+cCqT2huNpcTLjEO/E9x/Vo8mWfemXbPn9+zbh4XtpjmVAbvJtVCEF/Lvfv\ngm9fgmbdzhL6nOoEs9QggyFJrdHWhOiFClFOmjLExlz50qBOLuWJJHkhAoGAClyJ\n2kStmNBwsGB0ieBujZ88rM4Y4Q+lIO5vVRq7DZK5SNSo8DCUUbhxHlwz+iUI2Xxx\n1Lvrz/bNEA+6B5wXtqRy9CYStFn5DnOEC2r8ZlDzyJUozLfPuriuD/G4Xo1WdprL\nPRtMjp+d8ePIJv8FXCII6/9nLKSoJDzfssLA1VUCgYEAxw3MCKGZd8zgtIzhiP4H\nWxLpq1JQ9AIPv6NBtq1sTnvQ69c3/ooLsrdUGh2F3i/r2qFPQ/h6AFWHFQbaKtdm\naUJuvzrdY0yPYj2ubDei46BP9lRoKeMbfcnxTvy59yie4A7DAeFMvrj6RKMkU8Z3\nSPrVAigd6X/G3VTIm8uhLVo=\n-----END PRIVATE KEY-----\n",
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