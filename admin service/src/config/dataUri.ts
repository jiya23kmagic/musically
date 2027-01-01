import type { Express } from "express";

const getBuffer = (file: Express.Multer.File) => ({
  content: `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
});

export default getBuffer;
