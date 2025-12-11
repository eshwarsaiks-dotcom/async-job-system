import React, { useState } from "react";
import api from "../api";

interface JobFormProps {
  onJobCreated: () => void;
}

const JobForm: React.FC<JobFormProps> = ({ onJobCreated }) => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate input
    if (!prompt.trim()) {
      alert("Prompt is required"); // immediate feedback
      return;
    }

    setLoading(true);
    try {
      await api.post("/jobs", { prompt });
      setPrompt(""); // clear input after success
      onJobCreated(); // trigger refresh in JobList
    } catch (err) {
      console.error(err);
      alert("Failed to submit job"); // network/server error
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter job prompt"
        style={{ padding: "5px", width: "300px" }}
      />
      <button type="submit" disabled={loading} style={{ marginLeft: "10px" }}>
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
};

export default JobForm;
