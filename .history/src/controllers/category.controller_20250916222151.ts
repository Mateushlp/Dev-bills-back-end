import { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../config/prisma";

const prisma = new PrismaClient();

export const getCategories = async (
    request:FastifyRequest,
     reply:FastifyReply
    ):Promise<void> => {

        try{
            const categories = await prisma.category.findMany();

    } catch(error){

    }
}