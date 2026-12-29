import type { RequestHandler } from "express";
import { providers } from "../data/providers.js";
import type { Provider } from "../provider.js";

export const listProviders: RequestHandler<
  object,
  { data: readonly Provider[] }
> = (_request, response) => {
  response.status(200).json({ data: providers });
};
