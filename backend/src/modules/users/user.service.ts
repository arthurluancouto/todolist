import { CreateUserInput } from "./dtos/register.dto";
import { userRepository } from "./user.repository";


export async function createUser(user: CreateUserInput): Promise<string | null> {
  const existingUser = await userRepository.findUserByEmail(user.email);

  if (existingUser) {
    return null;
  }

  const createdUser = await userRepository.createUser(user);

  if (!createdUser) {
    return null;
  }

  return createdUser.id;
}
