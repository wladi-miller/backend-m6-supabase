import { app } from "./app.js";
import { logger } from "./utils/logger.js";
import { connectToMongoDB } from "./db/mongodb.js";

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT muss zwischen 1 und 65535 liegen.");
}

await connectToMongoDB().catch((err) => {
  console.error("Failed to connect to MongoDB:", err);
  process.exit(1);
});

app.listen(port, () => {
  logger.info(`Server läuft auf http://localhost:${port}`);
});
