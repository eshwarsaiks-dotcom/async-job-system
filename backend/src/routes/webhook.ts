import express from "express";
import Job from "../models/Job";
import type { Request, Response } from "express";

const router = express.Router();

router.post("/callback", async (req: Request, res: Response) => {
  try {
    const secret = req.headers["x-shared-secret"];
    if (secret !== process.env.SHARED_SECRET) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { jobId, result } = req.body;
    const job = await Job.findByIdAndUpdate(
      jobId,
      { status: "COMPLETED", result },
      { new: true }
    );

    res.json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router; // ✅ Use export default
