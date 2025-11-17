import { ApiError } from "../utils/api-error";
import fs from "fs";
import path from "path";
import { User } from "../types/user";

const users = [
  { id: 1, name: "budi" },
  { id: 2, name: "joko" },
  { id: 3, name: "siti" },
];

const filePath = path.join(__dirname, "../../db.json");
const rawData = fs.readFileSync(filePath).toString();

export const getUsersService = () => {
  const result = JSON.parse(rawData);
  return result.users;
};

export const getUserService = (id: number) => {
  const result = users.find((user: User) => {
    return user.id === id;
  });

  if (!result) {
    throw new ApiError("user not found", 404);
  }

  return result;
};

export const createUserService = (body: { name: string }) => {
  const result = JSON.parse(rawData);

  const latestId = result.users[result.users.length - 1].id;

  result.users.push({ id: latestId + 1, name: body.name });

  fs.writeFileSync(filePath, JSON.stringify(result));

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
