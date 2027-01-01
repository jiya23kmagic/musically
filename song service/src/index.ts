import express from "express";
import dotenv from "dotenv";
import songRoutes from "./route.js";
import redis from "redis";
import cors from "cors";

dotenv.config();

export const redisClient = redis.createClient({
  url: process.env.REDIS_URL,
});

if (process.env.REDIS_URL) {
  redisClient
    .connect()
    .then(() => console.log("Connected to Redis"))
    .catch((error: unknown) => console.error("Unable to connect to Redis:", error));
}

const app = express();

app.use(cors());

app.use("/api/v1", songRoutes);

const port = process.env.PORT || 5001;

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
