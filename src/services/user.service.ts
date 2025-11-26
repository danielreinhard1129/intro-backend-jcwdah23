import { db } from "../config/db";
import prisma from "../config/prisma";
import { User } from "../types/user";
import { ApiError } from "../utils/api-error";

export const getUsersService = async () => {
  const users = await prisma.user.findMany();
  return users;
};

export const getUserService = async (id: number) => {
  const user = await prisma.user.findFirst({
    where: { id: id },
  });

  if (!user) {
    throw new ApiError("user not found", 404);
  }

  return user;
};

export const createUserService = async (body: { name: string }) => {
  await prisma.user.create({ data: body });
  return { message: "create user success" };
};

export const updateUserService = async (
  id: number,
  body: Partial<{ name: string }>
) => {
  await getUserService(id);

  await prisma.user.update({
    where: { id },
    data: body,
  });

  return { message: "update user success" };
};

export const deleteUserService = async (id: number) => {
  await getUserService(id);

  await prisma.user.delete({ where: { id } });

  return { message: "delete user success" };
};
