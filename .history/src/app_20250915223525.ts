import Fastify from 'fastify';


const app = Fastify();
app.register(import('./routes'));


export default app;