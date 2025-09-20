import type { FastifyInstance } from 'fastify';

async function routes(fastify: FastifyInstance) {
    
    fastify.get('/health', async () => {
        return {
            status: 'ok',
            message: 'devbills api rodando normalmente'
        };    
    });

}