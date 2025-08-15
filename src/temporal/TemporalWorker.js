// // // // src/temporal/TemporalWorker.js
// // // import { Worker } from "@temporalio/worker";
// // // import path from "path";
// // // import { fileURLToPath } from "url";
// // // import * as activities from "./activities/index.js";
// // // import connectDB from "../db/index.js";

// // // // Get __dirname equivalent in ES modules
// // // const __filename = fileURLToPath(import.meta.url);
// // // const __dirname = path.dirname(__filename);

// // // async function runWorker() {
// // //   try {
// // //     console.log("⏳ Connecting to MongoDB for Temporal Worker...");
// // //     await connectDB(); // ✅ Ensure DB connected before starting activities
// // //     console.log("✅ MongoDB connected for Temporal Worker");

// // //     const worker = await Worker.create({
// // //       // Point to the actual workflow file
// // //       workflowsPath: path.join(
// // //         __dirname,
// // //         "workflows",
// // //         "ProcessOrder.workflow.js"
// // //       ),
// // //       activities,
// // //       taskQueue: "ORDER_TASK_QUEUE", // ✅ must match startOrder
// // //     });

// // //     console.log("🚀 Temporal Worker started, listening on ORDER_TASK_QUEUE");
// // //     await worker.run();
// // //   } catch (err) {
// // //     console.error("❌ Worker failed:", err);
// // //     process.exit(1);
// // //   }
// // // }

// // // runWorker();

// // import dotenv from "dotenv";
// // import path from "path";

// // // ✅ Define __dirname in ESM
// // const __filename = url.fileURLToPath(import.meta.url);
// // const __dirname = path.dirname(__filename);

// // // dotenv.config(); // ✅ load .env before anything else
// //    // Load .env from project root
// // dotenv.config({ path: path.join(__dirname, "../../.env") });


// // import { Worker } from "@temporalio/worker";
// // import * as url from "url";
// // import * as activities from "./activities/index.js";
// // import connectDB from "../db/index.js";

// // // const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

// // async function runWorker() {
// //   try {
// //     console.log("⏳ Connecting to MongoDB for Temporal Worker...");
// //     console.log("📌 MONGODB_URI from env:", process.env.MONGODB_URI); // debug
// //     await connectDB();
// //     console.log("✅ MongoDB connected for Temporal Worker");

// //     const worker = await Worker.create({
// //       workflowsPath: path.join(__dirname, "workflows"),
// //       activities,
// //       taskQueue: "ORDER_TASK_QUEUE",
// //     });

// //     console.log("🚀 Temporal Worker started, listening on ORDER_TASK_QUEUE");
// //     await worker.run();
// //   } catch (err) {
// //     console.error("❌ Worker failed:", err);
// //     process.exit(1);
// //   }
// // }

// // runWorker();



// // src/temporal/TemporalWorker.js
// import dotenv from "dotenv";
// import path from "path";
// import { fileURLToPath } from "url";
// import { Worker } from "@temporalio/worker";
// import * as activities from "./activities/index.js";
// import connectDB from "../db/index.js";

// // ✅ ESM-safe __dirname
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // ✅ Load .env before using env variables
// dotenv.config({ path: path.join(__dirname, "../../.env") });

// async function runWorker() {
//     try {
//         console.log("⏳ Connecting to MongoDB for Temporal Worker...");
//         console.log("📌 MONGODB_URI from env:", process.env.MONGODB_URI);
//         await connectDB();
//         console.log("✅ MongoDB connected for Temporal Worker");

//         // const worker = await Worker.create({
//         //   // Option 1: Direct workflow file
//         //   workflowsPath: path.join(
//         //     __dirname,
//         //     "workflows",
//         //     "ProcessOrder.workflow.js"
//         //   ),

//         //   // Option 2: Folder (requires workflows/index.js)
//         //   // workflowsPath: path.join(__dirname, "workflows"),

//         //   activities,
//         //   taskQueue: "ORDER_TASK_QUEUE",
//         // });


//         const worker = await Worker.create({
//             workflowsPath: path.join(__dirname, "workflows"), // loads workflows/index.js
//             activities,
//             taskQueue: "ORDER_TASK_QUEUE",
//         });

//         console.log("🚀 Temporal Worker started, listening on ORDER_TASK_QUEUE");
//         await worker.run();
//     } catch (err) {
//         console.error("❌ Worker failed:", err);
//         process.exit(1);
//     }
// }

// runWorker();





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
