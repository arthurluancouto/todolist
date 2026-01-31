import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import { usersRoutes } from './modules/users/users.controller';
import { connectDatabase } from './common/database/connection';

const fastify = Fastify({
  logger: true,
});

fastify.register(cors, {
  origin: true,
});

fastify.register(usersRoutes);

const start = async () => {
  try {
    // Connect to database first
    await connectDatabase();

    // Then start the server
    await fastify.listen({ port: 3333, host: '0.0.0.0' });
    fastify.log.info(`Server is running on http://0.0.0.0:3333`);
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
};

start();
