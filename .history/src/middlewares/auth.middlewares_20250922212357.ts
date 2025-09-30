import type { FastifyReply, FastifyRequest } from "fastify";
import admin from "firebase-admin"

declare module "fastify"{
    interface FastifyRequest {
        userId?:string;
    }
}


export const authMiddleware = async( 
    request: FastifyRequest,
     reply:FastifyReply
    ):Promise<void> =>{
    const authHeader = request.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer")){
        reply.code(401).send({error: "Token de autorizacao nao fornecido"})
        return
    }
    const token = authHeader.replace("Bearer ", "console.log("Token Bearer:", token);").trim();
    try{
        const decodedToken = await admin.auth().verifyIdToken(token);
        request.userId = decodedToken.uid



    }catch(err){
        request.log.error("erro ao verifica token");
        reply.code(401).send({error:"token invalido ou expirado"})
        return;
    }
};
