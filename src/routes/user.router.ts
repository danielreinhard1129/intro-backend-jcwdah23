import express from "express";
import {
  createUserController,
  deleteUserController,
  getUserController,
  getUsersController,
  updateUserController,
} from "../controllers/user.controller";
import { verifyRole, verifyToken } from "../middlewares/jwt.middleware";

const router = express.Router();

router.get(
  "/",
  verifyToken(process.env.JWT_SECRET!),
  verifyRole(["SUPER_ADMIN", "ADMIN"]),
  getUsersController
);
router.get("/:id", getUserController);
router.post("/", createUserController);
router.patch("/:id", updateUserController);
router.delete("/:id", deleteUserController);

export default router;
