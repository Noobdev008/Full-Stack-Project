
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import healthRoutes from "./routes/health.routes.js";

const app = express();

// Security headers
app.use(helmet());

// Allow frontend requests
app.use(cors({
  origin: process.env.CLIENT_URL
}));

// Parse incoming JSON
app.use(express.json({ limit: "1mb" }));

// Log incoming HTTP requests
app.use(morgan("dev"));

// API routes
app.use("/api/health", healthRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

export default app;
