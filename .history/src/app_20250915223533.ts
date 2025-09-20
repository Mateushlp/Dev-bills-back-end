import Fastify from 'fastify';
import
const app = Fastify();
app.register(import('./routes'));


export default app;