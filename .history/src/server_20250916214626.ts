import app from "./app.js";
import dotenv from "dotenv";
import prisma from "./config/prisma.js";

dotenv.config();

const PORT = Number(process.env.PORT);

const startServer = async () => {
    try {   

      await prisma.$connect();




      await app.listen({ port: PORT }).then(() => {
          console.log(`Servidor rodando na porta ${PORT}`);
      });
        
  } catch (err) {
    console.error(err);
  }
};

startServer();