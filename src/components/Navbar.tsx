import { Link } from "react-router-dom";

function Navbar() {
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold" as const,
  };

  return (
    <nav
      style={{
        backgroundColor: "#0f172a",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 50px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2>🚀 HireFlow AI</h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
          alignItems: "center",
        }}
      >
        <Link to="/" style={linkStyle}>
          Home
        </Link>

        <Link to="/dashboard" style={linkStyle}>
          Dashboard
        </Link>

        <Link to="/jobs" style={linkStyle}>
          Jobs
        </Link>

        <Link to="/resume" style={linkStyle}>
          Resume
        </Link>

        <Link to="/auto-apply" style={linkStyle}>
          🤖 Auto Apply
        </Link>
      </div>

      <Link to="/login">
        <button
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Login
        </button>
      </Link>
    </nav>
  );
}

export default Navbar;