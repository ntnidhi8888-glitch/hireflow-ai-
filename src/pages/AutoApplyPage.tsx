import { useState } from "react";

function AutoApplyPage() {
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("Fresher");
  const [platform, setPlatform] = useState("Indeed");
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const startAutomation = () => {
    if (!role || !location) {
      alert("Please enter Job Role and Location.");
      return;
    }

    setRunning(true);
    setCompleted(false);
    setProgress(0);

    let value = 0;

    const timer = setInterval(() => {
      value += 20;
      setProgress(value);

      if (value >= 100) {
        clearInterval(timer);
        setRunning(false);
        setCompleted(true);
      }
    }, 600);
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
      <h1>🤖 Auto Apply Jobs</h1>

      <p>Configure your preferences and automatically apply to matching jobs.</p>

      <div
        style={{
          maxWidth: "550px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          marginTop: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Job Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ padding: "12px", borderRadius: "8px", border: "none" }}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ padding: "12px", borderRadius: "8px", border: "none" }}
        />

        <select
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          style={{ padding: "12px", borderRadius: "8px" }}
        >
          <option>Fresher</option>
          <option>1-2 Years</option>
          <option>3+ Years</option>
        </select>

        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          style={{ padding: "12px", borderRadius: "8px" }}
        >
          <option>Indeed</option>
          <option>LinkedIn</option>
          <option>Naukri</option>
        </select>

        <select style={{ padding: "12px", borderRadius: "8px" }}>
          <option>Nidhi CV 1.pdf</option>
        </select>

        <button
          onClick={startAutomation}
          style={{
            padding: "14px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🚀 Start Auto Apply
        </button>
      </div>

      {running && (
        <div style={{ marginTop: "35px", maxWidth: "550px" }}>
          <h2>⏳ Auto Applying...</h2>

          <div
            style={{
              width: "100%",
              height: "20px",
              background: "#374151",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "#22c55e",
                transition: "0.5s",
              }}
            ></div>
          </div>

          <p style={{ marginTop: "10px" }}>{progress}% Completed</p>
        </div>
      )}

      {completed && (
        <div
          style={{
            marginTop: "40px",
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            maxWidth: "550px",
          }}
        >
          <h2>✅ Auto Apply Completed</h2>

          <p>Platform : {platform}</p>
          <p>Role : {role}</p>
          <p>Location : {location}</p>
          <p>Experience : {experience}</p>

          <hr />

          <h3>Applied Companies</h3>

          <p>✔ Google</p>
          <p>✔ Microsoft</p>
          <p>✔ Infosys</p>
          <p>✔ TCS</p>
          <p>✔ Capgemini</p>

          <h2 style={{ color: "#38bdf8" }}>
            Successfully Applied to 5 Jobs 🎉
          </h2>
        </div>
      )}
    </div>
  );
}

export default AutoApplyPage;