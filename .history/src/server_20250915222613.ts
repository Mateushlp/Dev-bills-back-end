import app from "./app";

const PORT = 3001

const startServer = async () => {
  
    try {
        await app.listen({
            port: PORT}.Then(() => {
                console.log(`HTTP Server running on http://localhost:${PORT}`)
            } 
            catch(err) {
        console.error(err)
    }
}