import React, { useEffect, useState } from "react";
import api from "../api";

interface Job {
  _id: string;
  prompt: string;
  status: string;
  result?: string;
}

interface JobListProps {
  refreshTrigger: boolean; // <-- from App.tsx
}

const JobList: React.FC<JobListProps> = ({ refreshTrigger }) => {
  const [jobs, setJobs] = useState<Job[]>([]);

  const fetchJobs = async () => {
    try {
      const res = await api.get("/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch initially + on refreshTrigger change
  useEffect(() => {
    fetchJobs();
  }, [refreshTrigger]);

  // Poll every 3 seconds
  useEffect(() => {
    const interval = setInterval(fetchJobs, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {jobs.map((job) => (
        <div key={job._id} style={{ marginBottom: "10px" }}>
          <b>{job.prompt}</b> — {job.status}
          {job.result && <div>Result: {job.result}</div>}
        </div>
      ))}
    </div>
  );
};

export default JobList;
