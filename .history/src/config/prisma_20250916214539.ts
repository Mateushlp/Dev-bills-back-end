import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const prismaConnect = async () => {

    try{
        await prisma.$connect();
        console.log("Prisma connected to database");
    }
    catch(error){
        console.error()
    
    }
};

export default prisma;