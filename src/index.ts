import express from "express";
import router from "./routes/router.js";
import { requestLogger } from "./middleware/requestLogger.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use(requestLogger);

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "backend-m6-supabase" });
});

app.use("/api", router);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
