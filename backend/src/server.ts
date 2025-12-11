import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import jobsRoute from "./routes/jobs";
import webhookRoute from "./routes/webhook";
import workerRoute from "./routes/worker"; // <- fixed import

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/jobs", jobsRoute);
app.use("/webhook", webhookRoute);
app.use("/worker", workerRoute); // mount worker route

const PORT = process.env.PORT || 4000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected!");
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  })
  .catch((err: any) => console.error("MongoDB error:", err));
