import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "atlas-credentials.env" });

export async function connectToMongoDB() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("MONGODB_URI is not defined in atlas-credentials.env");
  }

  try {
    await mongoose.connect(mongoUri, {
      dbName: "Modul6",
    });
    console.log("You successfully connected to MongoDB!");
  } catch (err) {
    console.dir(err);
    throw err;
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await mongoose.connection.close();
}
