import express from "express";
import router from "./routes/router.js";
import { requestLogger } from "./middleware/request-logger.js";
import { errorHandler } from "./middleware/error-handler.js";

export const app = express();

app.use(requestLogger);
app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "backend-m6-supabase" });
});
app.use("/api", router);
app.use((_req, res) => {
  res.status(404).json({ message: "Route nicht gefunden." });
});
app.use(errorHandler);
