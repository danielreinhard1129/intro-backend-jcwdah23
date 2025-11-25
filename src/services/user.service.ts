import { db } from "../config/db";
import { User } from "../types/user";
import { ApiError } from "../utils/api-error";

export const getUsersService = async () => {
  const query = "select * from users";
  const { rows } = await db.query<User>(query);
  return rows;
};

export const getUserService = async (id: number) => {
  const query = `select * from users where id = ${id}`;
  const { rows } = await db.query<User>(query);

  if (!rows.length) {
    throw new ApiError("user not found", 404);
  }

  return rows[0];
};

export const createUserService = async (body: { name: string }) => {
  const query = `insert into users (name) values ($1)`;
  await db.query<User>(query, [body.name]);
  return { message: "create user success" };
};

export const updateUserService = async (
  id: number,
  body: Partial<{ name: string }>
) => {
  const existingUser = await getUserService(id);
  const updatedName = body.name ?? existingUser.name;
  const query = "update users set name = $1 where id = $2;";
  await db.query<User>(query, [updatedName, id]);
  return { message: "update user success" };
};

export const deleteUserService = async (id: number) => {
  await getUserService(id);
  const query = "delete from users where id = $1;";
  await db.query<User>(query, [id]);
  return { message: "delete user success" };
};
