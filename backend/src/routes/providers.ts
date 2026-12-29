import { Router } from "express";
import { listProviders } from "../controllers/providers.js";

export const providersRouter = Router();

providersRouter.get("/", listProviders);
