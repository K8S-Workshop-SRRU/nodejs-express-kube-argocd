import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "../types";

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode = 500,
  ) {
    super(message);
  }
}

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || "Internal Server Error";

  if (message === "User not found") res.status(404);
  else if (message === "Email already in use") res.status(409);
  else res.status(statusCode);

  res.json({ success: false, error: message });
};

export const notFound = (_req: Request, res: Response): void => {
  res.status(404).json({ success: false, error: "Route not found" });
};
