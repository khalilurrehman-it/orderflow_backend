import dotenv from "dotenv";
import connectDB from "./db/index.js";
import { app } from "./app.js";

// dotenv.config({
//   path: "./env",
// });

dotenv.config(); // ✅ uses default .env

connectDB()
  .then(() => {
    app.on("error", (error) => {
      console.log("Error occurred : ", error);
      throw error;
    });
    app.listen(process.env.PORT || 5000, () => {
      console.log(`App is listening on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection failed : ", error);
  });
