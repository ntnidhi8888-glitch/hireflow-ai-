import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section
      style={{
        minHeight: "85vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        background: "linear-gradient(135deg, #0f172a, #1e3a8a)",
        color: "white",
        padding: "40px",
      }}
    >
      <h1
        style={{
          fontSize: "3.8rem",
          marginBottom: "20px",
          fontWeight: "700",
        }}
      >
      HireFlow AI 
      </h1>

      <p
        style={{
          fontSize: "1.3rem",
          maxWidth: "700px",
          color: "#dbeafe",
          lineHeight: "1.8",
          marginBottom: "35px",
        }}
      >
        Find jobs faster with AI. Analyze your resume, discover matching jobs,
        track applications, and manage your career from one powerful dashboard.
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <button
          onClick={() => navigate("/login")}
          style={{
            padding: "15px 35px",
            border: "none",
            borderRadius: "12px",
            background: "#3b82f6",
            color: "white",
            fontSize: "17px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          🚀 Get Started
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            padding: "15px 35px",
            border: "2px solid white",
            borderRadius: "12px",
            background: "transparent",
            color: "white",
            fontSize: "17px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          📄 View Demo
        </button>
      </div>
    </section>
  );
}

export default Hero;