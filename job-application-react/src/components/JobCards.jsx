function JobCard({ job, deleteJob, updateStatus }) {
    return (
      <div className="job-card">
        <h3>{job.company}</h3>
  
        <p>
          <strong>Role:</strong> {job.role}
        </p>
  
        <p>
          <strong>Date:</strong> {job.date}
        </p>
  
        <p>
          <strong>Notes:</strong> {job.notes}
        </p>
  
        <select
          value={job.status}
          onChange={(e) =>
            updateStatus(job.id, e.target.value)
          }
        >
          <option>Applied</option>
          <option>Interviewing</option>
          <option>Selected</option>
          <option>Rejected</option>
        </select>
  
        <button
          className="delete-btn"
          onClick={() => deleteJob(job.id)}
        >
          Delete
        </button>
      </div>
    );
  }
  
  export default JobCard;