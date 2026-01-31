import { User } from "../../common/database/schemas/user.schema";
import { CreateUserInput } from "./dtos/register.dto";

async function createUser(dto: CreateUserInput) {
  const user = await User.create({
    createdAt: new Date(),
    updatedAt: new Date(),
    name: dto.name,
    email: dto.email,
    password: dto.password,
  });

  return user;
}


async function findUserByEmail(email: string) {
  const user = await User.findOne({ email });
  return user;
}

async function findUserById(id: string) {
  const user = await User.findById(id);
  return user;
}

export const userRepository = {
  createUser,
  findUserByEmail,
  findUserById,
}
