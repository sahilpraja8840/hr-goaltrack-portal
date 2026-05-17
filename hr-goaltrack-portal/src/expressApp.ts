import express, { Express, Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import goalRoutes from "./routes/goalRoutes";
import checkInRoutes from "./routes/checkInRoutes";
import adminRoutes from "./routes/adminRoutes";
import { errorHandler } from "./middleware/errorMiddleware";

export default function appConfig(app: Express) {
  app.use(cors());
  app.use(express.json());

  // Database check middleware - blocks API calls if DB is down
  const dbCheck = (req: Request, res: Response, next: NextFunction) => {
    // Skip check for non-API routes and the health route
    if (!req.path.startsWith("/api/")) {
      return next();
    }
    
    if (req.path === "/api/health") {
      return next();
    }

    if (mongoose.connection.readyState !== 1) {
      console.warn(`[DB-CHECK] Blocking ${req.method} ${req.path} - Database readyState: ${mongoose.connection.readyState}`);
      return res.status(503).json({
        message: "Database not connected",
        details: "The server is unable to reach the database. Please ensure you have: 1. Whitelisted 0.0.0.0/0 in MongoDB Atlas. 2. Provided the correct password in Settings -> Secrets (no < > brackets).",
        readyState: mongoose.connection.readyState
      });
    }
    next();
  };
  app.use(dbCheck);

  // Request logger
  app.use((req, res, next) => {
    console.log(`[API Request] ${req.method} ${req.path}`);
    next();
  });

  // API Routes
  app.use("/api/auth", authRoutes);
  app.use("/api/goals", goalRoutes);
  app.use("/api/checkins", checkInRoutes);
  app.use("/api/admin", adminRoutes);

  // Health check
  app.get("/api/health", (req, res) => {
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    res.json({ 
      status: "ok",
      database: {
        connected: mongoose.connection.readyState === 1,
        state: states[mongoose.connection.readyState] || "unknown",
        readyState: mongoose.connection.readyState
      }
    });
  });

  // Catch-all for undefined API routes to return JSON instead of HTML
  // Placing this BEFORE error handler but AFTER valid routes
  app.all("/api/*", (req, res) => {
    res.status(404).json({ 
      message: `API route not found: ${req.method} ${req.path}`,
      suggestedAction: "Please ensure you are using the correct API endpoint."
    });
  });

  // Error Handling Middleware
  app.use(errorHandler);
}
