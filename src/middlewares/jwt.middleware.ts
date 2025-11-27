import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/api-error";
import { verify } from "jsonwebtoken";
import { Role } from "@prisma/client";

export const verifyToken = (secretKey: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) throw new ApiError("No token provided", 401);

    verify(token, secretKey, (err, payload) => {
      if (err) {
        throw new ApiError("Invalid token / token expired", 401);
      }

      res.locals.user = payload;
      next();
    });
  };
};

export const verifyRole = (roles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = res.locals.user.role;

    if (!userRole || !roles.includes(userRole)) {
      throw new ApiError("unauthorized", 401);
    }

    next();
  };
};
