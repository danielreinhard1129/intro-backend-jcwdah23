import { Prisma, User } from "@prisma/client";
import prisma from "../config/prisma";
import { PaginationQueryParams } from "../types/pagination";
import { ApiError } from "../utils/api-error";

export interface GetUsersQuery extends PaginationQueryParams {
  search?: string;
}

export const getUsersService = async (query: GetUsersQuery) => {
  const { page, take, sortBy, sortOrder, search } = query;

  const whereClause: Prisma.UserWhereInput = {};

  if (search) {
    whereClause.name = { contains: search, mode: "insensitive" };
  }

  const users = await prisma.user.findMany({
    where: whereClause,
    skip: (page - 1) * take, // offset
    take, // limit
    orderBy: { [sortBy]: sortOrder },
    include: { addresses: true },

    // include: { addresses: { select: { label: true, street: true } } },
  });

  const total = await prisma.user.count({ where: whereClause });

  return {
    data: users,
    meta: { page, take, total },
  };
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

export const createUserService = async (body: User) => {
  await prisma.$transaction(async (tx) => {
    // process 1
    const newUser = await tx.user.create({ data: body });

    // process 2
    await tx.address.create({
      data: {
        label: "rumah jkt",
        city: "jkt",
        street: "jl jkt",
        userId: newUser.id,
      },
    });
  });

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
