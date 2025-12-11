import express from "express";
import axios from "axios";

// Type-only imports for TypeScript
import type { Request, Response } from "express";

const router = express.Router();

// Mock worker endpoint to simulate async job processing
router.post("/start", async (req: Request, res: Response) => {
  try {
    const { jobId } = req.body;
    console.log("Mock worker started for job:", jobId);

    // Simulate AI processing delay (5 seconds)
    setTimeout(async () => {
      try {
        await axios.post(
          "http://localhost:4000/webhook/callback",
          { jobId, result: `Processed result for job ${jobId}` },
          { headers: { "x-shared-secret": process.env.SHARED_SECRET } }
        );
        console.log("Mock worker finished for job:", jobId);
      } catch (err) {
        console.error("Error calling webhook callback:", err);
      }
    }, 5000);

    res.json({ queued: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to start mock worker" });
  }
});

export default router;
