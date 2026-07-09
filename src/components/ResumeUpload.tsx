import { useState } from "react";

function ResumeUpload() {
  const [fileName, setFileName] = useState("");
  const [showAnalysis, setShowAnalysis] = useState(false);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files && event.target.files.length > 0) {
      setFileName(event.target.files[0].name);
      setShowAnalysis(false);
    }
  };

  const handleUpload = () => {
    if (fileName === "") {
      alert("Please select a resume first.");
      return;
    }

    alert("Resume uploaded successfully!");
    setShowAnalysis(true);
  };

  return (
    <section
      style={{
        background: "#0f172a",
        color: "white",
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem" }}>📄 Upload Your Resume</h2>

      <p
        style={{
          marginTop: "10px",
          color: "#cbd5e1",
        }}
      >
        Upload your resume to get AI-powered suggestions.
      </p>

      <div style={{ marginTop: "30px" }}>
        <input
          type="file"
          onChange={handleFileChange}
          style={{
            padding: "10px",
            background: "white",
            borderRadius: "8px",
          }}
        />
      </div>

      {fileName && (
        <p
          style={{
            marginTop: "20px",
            color: "#38bdf8",
            fontWeight: "bold",
          }}
        >
          Selected File: {fileName}
        </p>
      )}

      <button
        onClick={handleUpload}
        style={{
          marginTop: "20px",
          padding: "12px 30px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        Upload Resume
      </button>

      {showAnalysis && (
        <div
          style={{
            marginTop: "40px",
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            maxWidth: "550px",
            marginInline: "auto",
            textAlign: "left",
          }}
        >
          <h2>🤖 AI Resume Analysis</h2>

          <h3
            style={{
              marginTop: "15px",
              color: "#38bdf8",
            }}
          >
            Overall Score: 92%
          </h3>

          <p style={{ marginTop: "15px" }}>✅ ATS Friendly Resume</p>
          <p>✅ Skills Match</p>
          <p>✅ Good Formatting</p>

          <h3 style={{ marginTop: "20px" }}>📌 AI Suggestions</h3>

          <ul style={{ paddingLeft: "20px", marginTop: "10px" }}>
            <li>Add more projects.</li>
            <li>Include certifications.</li>
            <li>Improve resume keywords.</li>
            <li>Highlight internship experience.</li>
          </ul>
        </div>
      )}
    </section>
  );
}

export default ResumeUpload;