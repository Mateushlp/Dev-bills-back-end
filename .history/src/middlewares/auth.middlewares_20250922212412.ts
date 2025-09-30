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
    const token = authHeader.replace("Bearer ", "eyJhbGciOiJSUzI1NiIsImtpZCI6IjUwMDZlMjc5MTVhMTcwYWIyNmIxZWUzYjgxZDExNjU0MmYxMjRmMjAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiTWF0ZXVzIEhlbnJpcXVlIiwicGljdHVyZSI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hL0FDZzhvY0k4bzZJamwwNmU4OG9TZURtWEdRZnU2RE1XZlFwbWwwQk9NNXhnNldWMXMySWdCcTZ6YXc9czk2LWMiLCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vZGV2YmlsbHMtMmY4ZTkiLCJhdWQiOiJkZXZiaWxscy0yZjhlOSIsImF1dGhfdGltZSI6MTc1ODU4NjExMywidXNlcl9pZCI6IkNXYUN1N2tnYXFQNFRINmlHZ0dZNHpvcjZqUDIiLCJzdWIiOiJDV2FDdTdrZ2FxUDRUSDZpR2dHWTR6b3I2alAyIiwiaWF0IjoxNzU4NTg2MTEzLCJleHAiOjE3NTg1ODk3MTMsImVtYWlsIjoibWF0ZXVzbGhwMTU3QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7Imdvb2dsZS5jb20iOlsiMTEyMzE2ODMxMjQ0NTI2OTYyNDQzIl0sImVtYWlsIjpbIm1hdGV1c2xocDE1N0BnbWFpbC5jb20iXX0sInNpZ25faW5fcHJvdmlkZXIiOiJnb29nbGUuY29tIn19.R5oVSFmZBvsLGyd4QCo5VN_6hWSNUOT7M50FhAaUuQ-iaakGNv46osP2JjAb2mrAibqBehyEDxKCJSYjDNQP0sr3gZhmCBvw8dmwDKK548N7KyET-24DoVvtqen3z35mcOdqsI8hrZhwhsbavv_OAPONkF13d9Uk00LLxKULTuK4wpeUkuQlRSTSDNXqGv6yEwuKahEztMtoutMNAfSnuKWca6HRSyuZaDlBb5URvlxGkX-mvsB0QW-tro0sa-WL1uRfkiTMqmcdf4OgNMMWFu4siL8vkgacK38a4-dyeLxli6MjRMJoiRI2xcOxORmyuqMUxjBKuK5aOlVOz8fHDg").trim();
    try{
        const decodedToken = await admin.auth().verifyIdToken(token);
        request.userId = decodedToken.uid



    }catch(err){
        request.log.error("erro ao verifica token");
        reply.code(401).send({error:"token invalido ou expirado"})
        return;
    }
};
