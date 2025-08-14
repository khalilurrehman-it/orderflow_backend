import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// app.use(
//   cors({
//     origin: process.env.CORS_ORIGIN,
//     credentials: true,
//   })
// );

app.use(
  cors({
    origin: ["http://localhost:3000", "http://192.168.31.34:3000"], // Replace with your mobile IP
    credentials: true, // Needed if you're using cookies/auth headers
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "2048kb" }));
app.use(express.urlencoded({ extended: true, limit: "2048kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// Importing routes
import orderRoutes from "./routes/Order.routes.js";

// Routes Declarations
app.use("/api/v1/orders", orderRoutes);
// http://localhost:8000/api/v1/orders

export { app };
