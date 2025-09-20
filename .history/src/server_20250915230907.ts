import app from "./app.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

const startServer = async () => {

    try {   
      await app.listen({ port: PORT }).then(() => {
          console.log(`Servidor rodando na porta ${PORT}`);
      });
        
  } catch (err) {
    console.error(err);
  }
};

startServer();