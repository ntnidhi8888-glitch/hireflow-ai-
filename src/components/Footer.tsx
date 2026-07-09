function Footer() {
  return (
    <footer
      style={{
        background: "#020617",
        color: "white",
        padding: "50px 30px",
        marginTop: "60px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        {/* Logo */}
        <div>
          <h2 style={{ color: "#3b82f6" }}>🚀 HireFlow AI</h2>

          <p
            style={{
              color: "#cbd5e1",
              maxWidth: "320px",
              lineHeight: "1.8",
            }}
          >
            AI-powered platform to analyze resumes, discover jobs,
            automate applications and manage your career journey.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3>Quick Links</h3>

          <p>🏠 Home</p>
          <p>📄 Resume</p>
          <p>💼 Jobs</p>
          <p>📊 Dashboard</p>
          <p>🤖 Auto Apply</p>
        </div>

        {/* Technologies */}
        <div>
          <h3>Built With</h3>

          <p>⚛ React</p>
          <p>📘 TypeScript</p>
          <p>🔥 Firebase</p>
          <p>⚡ Vite</p>
          <p>🤖 Playwright</p>
        </div>

        {/* Contact */}
        <div>
          <h3>Contact</h3>

          <p>📧 Email : nt.nidhi8888@gmail.com</p>
          <p>📍 India</p>

          <p style={{ color: "#60a5fa" }}>
            Built with ❤️ by Nidhi Tiwari
          </p>
        </div>
      </div>

      <hr
        style={{
          margin: "35px 0",
          borderColor: "#334155",
        }}
      />

      <p
        style={{
          textAlign: "center",
          color: "#94a3b8",
        }}
      >
        © 2026 HireFlow AI | All Rights Reserved
      </p>
    </footer>
  );
}

export default Footer;