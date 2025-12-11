import mongoose from "mongoose";
import dotenv from "dotenv";
import Job from "./models/Job";

dotenv.config();

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    await Job.deleteMany({});
    console.log("All jobs cleared!");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
