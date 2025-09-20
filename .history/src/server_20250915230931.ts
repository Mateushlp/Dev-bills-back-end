import app from "./app.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT;

const startServer = async () => {

    try {   
      await app.listen({ PORT: PORT }).then(() => {
          console.log(`Servidor rodando na porta ${PORT}`);
      });
        
  } catch (err) {
    console.error(err);
  }
};

startServer();