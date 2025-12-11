import express from "express";
import Job from "../models/Job";
import axios from "axios";
import type { Request, Response } from "express";

const router = express.Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: "Prompt is required" });

    const newJob = await Job.create({ prompt, status: "PENDING" });

    await axios.post("http://localhost:4000/worker/start", { jobId: newJob._id });

    res.status(201).json(newJob);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/", async (req: Request, res: Response) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router; // ✅ Use export default
