import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import express from "express";
import path from "path";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  const rootDir = path.resolve(process.cwd());

  app.use("/css", express.static(path.join(rootDir, "css")));
  app.use("/js", express.static(path.join(rootDir, "js")));
  app.use("/images", express.static(path.join(rootDir, "images")));

  app.get("/", (_req, res) => {
    res.sendFile(path.join(rootDir, "index.html"));
  });

  return httpServer;
}
