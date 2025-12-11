// Avoid TypeScript redeclare issues by using "import = require" syntax
import mongoose = require("mongoose");

const JobSchema = new mongoose.Schema(
  {
    prompt: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "COMPLETED"],
      default: "PENDING",
    },
    result: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export = mongoose.model("Job", JobSchema);
