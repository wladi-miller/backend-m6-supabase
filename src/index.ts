import express from "express";
import router from "./routes/router.js";
import { requestLogger } from "./middleware/requestLogger.js";

const app = express();
const port = 3000;

app.use(requestLogger);

app.get("/", (req, res) => {
  res.send("Hello, Test!");
});

app.use("/api", router);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
