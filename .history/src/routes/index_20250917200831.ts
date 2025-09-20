import type { FastifyInstance } from 'fastify';
import categoryRoutes from './category.routes';
import transactionsRoutes from './transaction.routes';

export async function routes(fastify: FastifyInstance): Promise<void> {
    fastify.get('/health', async () => {
        return {
            status: 'ok',
            message: 'devbills api rodando normalmente'
        };    
    });

    fastify.register(categoryRoutes, { prefix: '/categories' });
    fastify.register(transactionsRoutes, { prefix: '/transactions' });

}
export default routes;