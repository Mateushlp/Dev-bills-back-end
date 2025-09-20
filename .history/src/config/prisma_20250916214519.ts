import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const prismaConnect = async () => {

    try{
        await prisma.$connect();
        conso
    }
    catch(error){
    
    }
};

export default prisma;