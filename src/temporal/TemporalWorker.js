// src/temporal/TemporalWorker.js
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { Worker } from "@temporalio/worker";
import * as activities from "./activities/index.js";
import connectDB from "../db/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env
dotenv.config({ path: path.join(__dirname, "../../.env") });

async function runWorker() {
  try {
    console.log("⏳ Connecting to MongoDB for Temporal Worker...");
    console.log("📌 MONGODB_URI from env:", process.env.MONGODB_URI);
    await connectDB();
    console.log("✅ MongoDB connected for Temporal Worker");

    const worker = await Worker.create({
      workflowsPath: path.join(__dirname, "workflows"), // points to workflows/index.js
      activities,
      taskQueue: "ORDER_TASK_QUEUE",
    });

    console.log("🚀 Temporal Worker started, listening on ORDER_TASK_QUEUE");
    await worker.run();
  } catch (err) {
    console.error("❌ Worker failed:", err);
    process.exit(1);
  }
}

runWorker();
