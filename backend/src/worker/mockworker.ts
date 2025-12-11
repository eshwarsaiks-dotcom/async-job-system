// src/worker/mockWorker.ts
import axios from "axios";

export const startMockWorker = async (jobId: string) => {
  console.log("Mock worker started for job:", jobId);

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
};
