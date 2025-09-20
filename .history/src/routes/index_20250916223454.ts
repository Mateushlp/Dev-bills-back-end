import type { FastifyInstance } from 'fastify';

export async function routes(fastify: FastifyInstance): Promise<void> {
    
    fastify.get('/health', async () => {
        return {
            status: 'ok',
            message: 'devbills api rodando normalmente'
        };    
    });

    fastify.register(categ)

}