import app from "./app.js";
import dotenv from "dotenv";
import { prismaConnect } from "./config/prisma.js";
import { initializeGlobalCategories } from "./services/globalCategories.service.js";
import { env } from "./config/env.js";

dotenv.config();

const PORT = Number(process.env.PORT) || 3001;

const startServer = async () => {
  try {
    await prismaConnect();
    await initializeGlobalCategories();

    await app.listen({ port: PORT }).then(() => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (err) {
    console.error(err);
  }
};

startServer();
