import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./route.js";
import cors from "cors";

dotenv.config();

const connectDb = async () => {
  await mongoose.connect(process.env.MONGO_URI as string, {
    dbName: "Spotify",
  });
  console.log("Mongo Db Connected");
};

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/v1", userRoutes);

app.get("/", (req, res) => {
  res.send("Server is working");
});

const port = process.env.PORT || 5000;

const startServer = async () => {
  await connectDb();
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

void startServer().catch((error: unknown) => {
  console.error("Unable to start user service:", error);
  process.exitCode = 1;
});
