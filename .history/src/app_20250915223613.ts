import Fastify from 'fastify';
import routes from './routes';

const app = Fastify();
app.register();


export default app;