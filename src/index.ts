import express from "express";
import kurseRoutes from "./router/kurse.route.js";
import { requestLogger } from "./middleware/requestLogger.js";

const app = express();
const port = 3000;

app.use(requestLogger);

app.get("/", (req, res) => {
  res.send("Hello, Test!");
});

app.use("/kurse", kurseRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
