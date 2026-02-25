import { Request, Response, NextFunction } from "express";
import { userService } from "../services/user.service";
import { ApiResponse, User } from "../types";

export const UserController = {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const result = await userService.getAll(page, limit);
      res.json({ success: true, data: { ...result, page, limit } });
    } catch (e) {
      next(e);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.getById(req.params.id);
      res.json({ success: true, data: user });
    } catch (e) {
      next(e);
    }
  },

  async create(req: Request, res: Response<ApiResponse>, next: NextFunction) {
    try {
      const user = await userService.create(req.body);
      res
        .status(201)
        .json({ success: true, data: user, message: "User created" });
    } catch (e) {
      next(e);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.update(req.params.id, req.body);
      res.json({ success: true, data: user, message: "User updated" });
    } catch (e) {
      next(e);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await userService.delete(req.params.id);
      res.json({ success: true, message: "User deleted" });
    } catch (e) {
      next(e);
    }
  },
};
