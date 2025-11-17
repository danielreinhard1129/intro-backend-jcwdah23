import { ApiError } from "../utils/api-error";

const users = [
  { id: 1, name: "budi" },
  { id: 2, name: "joko" },
  { id: 3, name: "siti" },
];

export const getUsersService = () => {
  return users;
};

export const getUserService = (id: number) => {
  const result = users.find((user) => {
    return user.id === id;
  });

  if (!result) {
    throw new ApiError("user not found", 404);
  }

  return result;
};

export const createUserService = (body: { name: string }) => {
  const latestId = users[users.length - 1].id;

  users.push({ id: latestId + 1, name: body.name });

  return { message: "create user success" };
};

export const updateUserService = (
  id: number,
  body: Partial<{ name: string }>
) => {
  // cari datanya berdasarkan parameter id
  const index = users.findIndex((user) => {
    return user.id === id;
  });

  // kalo ga ada throw error
  if (index === -1) {
    throw new ApiError("user not found", 404);
  }

  // kalo ada, update datanya berdasarkan parameter body
  users[index] = { ...users[index], ...body };

  return { message: "update user success" };
};

export const deleteUserService = (id: number) => {
  // cari datanya berdasarkan parameter id
  const index = users.findIndex((user) => {
    return user.id === id;
  });

  // kalo ga ada throw error
  if (index === -1) {
    throw new ApiError("user not found", 404);
  }

  users.splice(index, 1);

  return { message: "delete user success" };
};
