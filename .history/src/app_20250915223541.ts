import Fastify from 'fastify';
import routes from './routes';

const app = Fastify();
app.register(import('./routes'));


export default app;