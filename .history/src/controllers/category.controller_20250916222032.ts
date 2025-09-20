import { FastifyReply, FastifyRequest } from "fastify";

export const getCategories = async (
    request:FastifyRequest,
     reply:FastifyReply
    ):Promise<void> => {

        try{
            const categories = await prisma.category.findMany();

    } catch(error){

    }
}