import express from "express";
import dotenv from "dotenv";
import { sql } from "./config/db.js";
import adminRoutes from "./route.js";
import cloudinary from "cloudinary";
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

cloudinary.v2.config({
  cloud_name: process.env.Cloud_Name,
  api_key: process.env.Cloud_Api_Key,
  api_secret: process.env.Cloud_Api_Secret,
});

const app = express();

app.use(cors());

app.use(express.json());

async function initDB() {
  await sql`
        CREATE TABLE IF NOT EXISTS albums(
          id SERIAL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          description VARCHAR(255) NOT NULL,
          thumbnail VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
  `;

  await sql`
        CREATE TABLE IF NOT EXISTS songs(
          id SERIAL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          description VARCHAR(255) NOT NULL,
          thumbnail VARCHAR(255),
          audio VARCHAR(255) NOT NULL,
          album_id INTEGER REFERENCES albums(id) ON DELETE SET NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
  `;

  console.log("Database initialized successfully");
}

app.use("/api/v1", adminRoutes);

const port = process.env.PORT || 5000;

initDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`server is running on port ${port}`);
    });
  })
  .catch((error: unknown) => {
    console.error("Unable to initialize admin service:", error);
    process.exitCode = 1;
  });
