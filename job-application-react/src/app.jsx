import { useEffect, useState } from "react";
import JobForm from "./components/JobForm";
import JobCards from "./components/JobCards";
import Filter from "./components/Filter";

function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("jobs");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => {
    setJobs([
      ...jobs,
      {
        ...job,
        id: Date.now(),
      },
    ]);
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const updateStatus = (id, status) => {
    setJobs(
      jobs.map((job) =>
        job.id === id ? { ...job, status } : job
      )
    );
  };

  const filteredJobs = jobs.filter((job) =>
    job.company.toLowerCase().includes(search.toLowerCase())
  );

  const total = jobs.length;
  const interviews = jobs.filter(
    (job) => job.status === "Interviewing"
  ).length;
  const selected = jobs.filter(
    (job) => job.status === "Selected"
  ).length;
  const rejected = jobs.filter(
    (job) => job.status === "Rejected"
  ).length;

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>

      <div className="stats">
        <div className="card">
          <h2>{total}</h2>
          <p>Total</p>
        </div>

        <div className="card">
          <h2>{interviews}</h2>
          <p>Interviews</p>
        </div>

        <div className="card">
          <h2>{selected}</h2>
          <p>Selected</p>
        </div>

        <div className="card">
          <h2>{rejected}</h2>
          <p>Rejected</p>
        </div>
      </div>

      <JobForm addJob={addJob} />

      <Filter search={search} setSearch={setSearch} />

      <div className="job-list">
        {filteredJobs.length === 0 ? (
          <p>No applications found.</p>
        ) : (
          filteredJobs.map((job) => (
            <JobCards
              key={job.id}
              job={job}
              deleteJob={deleteJob}
              updateStatus={updateStatus}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;