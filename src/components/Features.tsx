import { useNavigate } from "react-router-dom";

function Features() {
  const navigate = useNavigate();

  const features = [
    {
      icon: "📄",
      title: "Resume Analyzer",
      description:
        "Analyze your resume and receive AI-powered suggestions to improve your ATS score.",
      path: "/resume",
    },
    {
      icon: "💼",
      title: "Smart Job Search",
      description:
        "Discover jobs that match your skills, experience, and career goals.",
      path: "/jobs",
    },
    {
      icon: "🤖",
      title: "Auto Apply",
      description:
        "Manage applications efficiently and streamline your job search workflow.",
      path: "/auto-apply",
    },
  ];

  return (
    <section
      style={{
        background: "#111827",
        color: "white",
        padding: "80px 40px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "2.5rem",
          marginBottom: "50px",
        }}
      >
        ⭐ Our Features
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "25px",
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        {features.map((feature, index) => (
          <div
            key={index}
            onClick={() => navigate(feature.path)}
            style={{
              background: "#1e293b",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div style={{ fontSize: "3rem" }}>{feature.icon}</div>

            <h3 style={{ marginTop: "20px" }}>{feature.title}</h3>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: "15px",
                lineHeight: "1.7",
              }}
            >
              {feature.description}
            </p>

            <button
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Open →
            </button>
          </div>
        ))}
      </div>

      {/* Trusted By Section */}

      <div
        style={{
          marginTop: "80px",
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>
          ⭐ Trusted By Students Worldwide
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            flexWrap: "wrap",
            fontSize: "20px",
            fontWeight: "bold",
            color: "#60a5fa",
          }}
        >
          <span>Google</span>
          <span>Microsoft</span>
          <span>Infosys</span>
          <span>TCS</span>
          <span>Capgemini</span>
        </div>
      </div>

      {/* Stats */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
          marginTop: "60px",
        }}
      >
        <div>
          <h1>1000+</h1>
          <p>Students</p>
        </div>

        <div>
          <h1>5000+</h1>
          <p>Applications</p>
        </div>

        <div>
          <h1>95%</h1>
          <p>Resume Success Rate</p>
        </div>
      </div>
    </section>
  );
}

export default Features;