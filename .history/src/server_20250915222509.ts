import app from "./app";

const PORT = 3001

const startServer = async () => {
  
    try {
        await app.listen({ port: 3001, host: '
    } catch (err) {
        console.error(err)
    }
}