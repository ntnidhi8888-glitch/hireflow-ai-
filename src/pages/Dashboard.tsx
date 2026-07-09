import { useState } from "react";

function Dashboard() {
  const [resumeScore] = useState(92);
  const [jobsApplied, setJobsApplied] = useState(38);
  const [interviews, setInterviews] = useState(7);
  const [savedJobs, setSavedJobs] = useState(18);

  const cardStyle = {
    background: "#1e293b",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
  };

  const buttonStyle = {
    marginTop: "15px",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold" as const,
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
      }}
    >
      <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>
        📊 Dashboard
      </h1>

      <p style={{ color: "#cbd5e1", marginBottom: "30px" }}>
        Welcome back! Track your applications and AI job search progress.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div style={cardStyle}>
          <h3>📄 Resume Score</h3>
          <h1 style={{ color: "#38bdf8" }}>{resumeScore}%</h1>
          <p>ATS Friendly Resume</p>
        </div>

        <div style={cardStyle}>
          <h3>💼 Jobs Applied</h3>
          <h1>{jobsApplied}</h1>
          <button
            onClick={() => setJobsApplied(jobsApplied + 1)}
            style={{ ...buttonStyle, background: "#2563eb" }}
          >
            + Apply Job
          </button>
        </div>

        <div style={cardStyle}>
          <h3>🎯 Interviews</h3>
          <h1>{interviews}</h1>
          <button
            onClick={() => setInterviews(interviews + 1)}
            style={{ ...buttonStyle, background: "#16a34a" }}
          >
            + Interview
          </button>
        </div>

        <div style={cardStyle}>
          <h3>❤️ Saved Jobs</h3>
          <h1>{savedJobs}</h1>
          <button
            onClick={() => setSavedJobs(savedJobs + 1)}
            style={{ ...buttonStyle, background: "#dc2626" }}
          >
            + Save Job
          </button>
        </div>
      </div>

      <div
        style={{
          marginTop: "50px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div style={cardStyle}>
          <h3>🤖 AI Auto Apply</h3>
          <p style={{ color: "#22c55e", fontWeight: "bold" }}>
            🟢 Ready to Start
          </p>
        </div>

        <div style={cardStyle}>
          <h3>📄 Resume Status</h3>
          <p style={{ color: "#22c55e", fontWeight: "bold" }}>
            ✅ Resume Uploaded
          </p>
        </div>

        <div style={cardStyle}>
          <h3>💼 Last Application</h3>
          <h2>Google</h2>
          <p>2 Minutes Ago</p>
        </div>

        <div style={cardStyle}>
          <h3>📈 Today's Activity</h3>
          <p>+5 Applications</p>
          <p>+1 Interview</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;