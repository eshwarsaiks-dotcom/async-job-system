import axios from "axios";

const API_BASE = "http://localhost:4000";

export const createJob = async (prompt: string) => {
  const response = await axios.post(`${API_BASE}/jobs`, { prompt });
  return response.data;
};

export const fetchJobs = async () => {
  const response = await axios.get(`${API_BASE}/jobs`);
  return response.data;
};
