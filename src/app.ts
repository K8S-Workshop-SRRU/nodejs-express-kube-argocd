import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import dotenv from "dotenv";

import { connectDB } from "./config/database";
import { swaggerSpec } from "./config/swagger";
import { UserModel } from "./models/user.model";
import routes from "./routes";
import { errorHandler, notFound } from "./middleware/error.middleware";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_PREFIX = process.env.API_PREFIX || "/api/v1";

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/docs.json", (_req, res) => res.json(swaggerSpec));

// Routes
app.use(API_PREFIX, routes);

// Error handling
app.use(notFound);
app.use(errorHandler);

const start = async () => {
  await connectDB();
  await UserModel.createTable();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📚 Swagger UI: http://localhost:${PORT}/docs`);
  });
};

start();

export default app;
