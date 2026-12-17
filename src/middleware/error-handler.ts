import type { ErrorRequestHandler } from "express";
import { InputError } from "../utils/validation.js";
import { logger } from "../utils/logger.js";

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) return next(error);

  if (error instanceof InputError || error instanceof URIError) {
    const message = error instanceof InputError ? error.message : "Ungültige URL.";
    res.status(400).json({ message });
    return;
  }

  logger.error("Anfrage fehlgeschlagen", {
    message: error instanceof Error ? error.message : "Datenbankfehler",
  });
  res.status(500).json({ message: "Interner Serverfehler." });
};
