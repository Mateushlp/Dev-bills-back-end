import app from "./app";

const PORT = 3001

const startServer = async () => {
  
    try {
        await app.listen({
            port: PORT}.Then(() => { 
            catch(err) {
        console.error(err)
    }
}