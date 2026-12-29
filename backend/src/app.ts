import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import { providersRouter } from "./routes/providers.js";

const defaultOrigins = "http://localhost:5173,http://localhost:4173";

export function createApp() {
  const app = express();
  const allowedOrigins = (process.env.FRONTEND_ORIGINS ?? defaultOrigins)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.disable("x-powered-by");
  app.use(cors({ origin: allowedOrigins }));
  app.use("/api/providers", providersRouter);

  app.use((_request, response) => {
    response.status(404).json({ error: { message: "Endpoint not found." } });
  });

  const handleError: ErrorRequestHandler = (
    error,
    _request,
    response,
    next,
  ) => {
    if (response.headersSent) {
      next(error);
      return;
    }

    console.error(error);
    response.status(500).json({ error: { message: "Internal server error." } });
  };

  app.use(handleError);
  return app;
}
