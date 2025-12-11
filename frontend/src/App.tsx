import React, { useState } from "react";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(false);

  const handleJobCreated = () => {
    // Toggle state to trigger JobList refresh
    setRefreshTrigger(prev => !prev);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Async Job Processing System</h2>

      {/* Pass required prop */}
      <JobForm onJobCreated={handleJobCreated} />

      <hr style={{ margin: "20px 0" }} />

      <h3>Job Status</h3>

      {/* Pass refresh trigger */}
      <JobList refreshTrigger={refreshTrigger} />
    </div>
  );
}

export default App;
