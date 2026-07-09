function ResumeAnalyzer() {
  return (
    <section
      style={{
        background: "#111827",
        color: "white",
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem" }}>🤖 AI Resume Analyzer</h2>

      <div
        style={{
          maxWidth: "700px",
          margin: "30px auto",
          background: "#1f2937",
          padding: "30px",
          borderRadius: "12px",
        }}
      >
        <h3>Resume Score: 92%</h3>

        <p>✅ Skills Found:</p>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            lineHeight: "2",
          }}
        >
          <li>✔ JavaScript</li>
          <li>✔ React</li>
          <li>✔ SQL</li>
          <li>✔ Firebase</li>
        </ul>

        <h3 style={{ marginTop: "30px" }}>Suggestions</h3>

        <p>
          Add more projects, improve your LinkedIn profile, and include ATS
          keywords to increase your resume score.
        </p>
      </div>
    </section>
  );
}

export default ResumeAnalyzer;