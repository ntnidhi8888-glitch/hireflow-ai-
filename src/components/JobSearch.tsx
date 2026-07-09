import { useState } from "react";

function JobSearch() {
  const [search, setSearch] = useState("");
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);

  const jobs = [
    {
      company: "Google",
      role: "Software Engineer",
      location: "Bangalore",
    },
    {
      company: "Microsoft",
      role: "Frontend Developer",
      location: "Hyderabad",
    },
    {
      company: "Infosys",
      role: "Data Analyst",
      location: "Pune",
    },
    {
      company: "TCS",
      role: "React Developer",
      location: "Mumbai",
    },
  ];

  const filteredJobs = jobs.filter(
    (job) =>
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase())
  );

  const handleApply = (company: string) => {
    if (appliedJobs.includes(company)) {
      alert("You have already applied to this company!");
      return;
    }

    setAppliedJobs([...appliedJobs, company]);
    alert(`Application sent to ${company}!`);
  };

  return (
    <section
      style={{
        background: "#111827",
        color: "white",
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem" }}>💼 Smart Job Search</h2>

      <input
        type="text"
        placeholder="Search company or role..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          marginTop: "25px",
          padding: "12px",
          width: "320px",
          borderRadius: "8px",
          border: "none",
          fontSize: "16px",
        }}
      />

      <div
        style={{
          marginTop: "35px",
          display: "grid",
          gap: "20px",
          maxWidth: "700px",
          marginInline: "auto",
        }}
      >
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job, index) => (
            <div
              key={index}
              style={{
                background: "#1e293b",
                padding: "20px",
                borderRadius: "10px",
              }}
            >
              <h3>{job.company}</h3>
              <p>{job.role}</p>
              <p>{job.location}</p>

              <button
                onClick={() => handleApply(job.company)}
                style={{
                  marginTop: "10px",
                  padding: "10px 20px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Apply Now
              </button>
            </div>
          ))
        ) : (
          <p>No jobs found.</p>
        )}
      </div>

      {/* Applied Jobs History */}
      <div
        style={{
          marginTop: "50px",
          background: "#1e293b",
          padding: "20px",
          borderRadius: "12px",
          maxWidth: "700px",
          marginInline: "auto",
        }}
      >
        <h2>📋 Applied Jobs History</h2>

        <p style={{ marginTop: "10px" }}>
          Total Applied Jobs: <b>{appliedJobs.length}</b>
        </p>

        {appliedJobs.length === 0 ? (
          <p style={{ marginTop: "15px" }}>No jobs applied yet.</p>
        ) : (
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              marginTop: "20px",
            }}
          >
            {appliedJobs.map((company, index) => (
              <li
                key={index}
                style={{
                  padding: "10px",
                  borderBottom: "1px solid #334155",
                }}
              >
                ✅ {company}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default JobSearch;