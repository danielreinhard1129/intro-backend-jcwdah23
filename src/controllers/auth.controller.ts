import { Request, Response } from "express";
import { loginService, registerService } from "../services/auth.service";

export const registerController = async (req: Request, res: Response) => {
  const result = await registerService(req.body);
  return res.status(200).send(result);
};

export const loginController = async (req: Request, res: Response) => {
  const result = await loginService(req.body);
  return res.status(200).send(result);
};
