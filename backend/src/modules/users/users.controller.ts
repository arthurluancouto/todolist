import { FastifyInstance } from "fastify";
import { createUser } from "./user.service";
import { registerSchema } from "./dtos/register.dto";
import { loginSchema } from "./dtos/login.dto";
import { getDtoError } from "../../common/utils/get-dto-error";


export async function usersRoutes(fastify: FastifyInstance) {
  fastify.post('/login', async (request, reply) => {
    const body = request.body

    const { success, data, error } = loginSchema.safeParse(body);

    if (!success) {
      return reply.status(400).send({ message: error.message });
    }

    return { message: 'Hello World' };
  });
  fastify.post('/register', async (request, reply) => {
    const body = request.body

    const { success, data, error } = registerSchema.safeParse(body);

    if (!success) {
      return reply.status(400).send({ message: getDtoError(error) });
    }

    const { name, email, password } = data;


    const user = await createUser({ name, email, password });

    return reply.status(201).send(user);
  });
}