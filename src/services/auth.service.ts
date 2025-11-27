import { User } from "@prisma/client";
import prisma from "../config/prisma";
import { ApiError } from "../utils/api-error";
import { comparePassword, hashPassword } from "../utils/password";
import { sign } from "jsonwebtoken";

export const registerService = async (
  body: Pick<User, "name" | "email" | "password">
) => {
  // 1. cari dulu emailnya udah kepake atau belum
  const user = await prisma.user.findFirst({ where: { email: body.email } });

  // 2. kalo emailnya sudah kepake throw error
  if (user) throw new ApiError("email already exist", 400);

  // 3. hashing body.password
  const hashedPassword = await hashPassword(body.password);

  // 4. create data user baru berdasarkan isi body dan hasil hashing passwordnya
  await prisma.user.create({
    data: { ...body, password: hashedPassword },
  });

  return { message: "register success" };
};

export const loginService = async (body: Pick<User, "email" | "password">) => {
  // 1. cek di db ada apa tidak emailnya
  const user = await prisma.user.findFirst({ where: { email: body.email } });

  // 2. kalo tidak ada throw error
  if (!user) throw new ApiError("Invalid credentials", 400);

  // 3. cek passwordnya valid atau tidak
  const isPassValid = await comparePassword(body.password, user.password);

  // 4. kalo passwordnya tidak valid throw error
  if (!isPassValid) throw new ApiError("Invalid credentials", 400);

  // 5. generate access token
  const payload = { id: user.id, role: user.role };
  const accessToken = sign(payload, process.env.JWT_SECRET!, {
    expiresIn: "2h",
  });

  // 6. return data usernya beserta tokennya
  const { password, ...userWithoutPassword } = user;
  return { ...userWithoutPassword, accessToken };
};
