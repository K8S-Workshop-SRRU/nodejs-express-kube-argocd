import { Router } from "express";
import userRoutes from "./user.routes";

const router = Router();

router.use("/users", userRoutes);

router.get("/health", (_req, res) => {
  res.json({ success: true, message: "OK", timestamp: new Date() });
});

export default router;
