import { useState } from "react";

function Profile() {
  const [name, setName] = useState("Nidhi Tiwari");
  const [email, setEmail] = useState("your-email@gmail.com");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("Mumbai, India");
  const [skills, setSkills] = useState("React, JavaScript, SQL, Firebase");
  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");
  const [saved, setSaved] = useState(false);

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "none",
    fontSize: "15px",
  };

  const saveProfile = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <section
      style={{
        background: "#0f172a",
        color: "white",
        padding: "60px 20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "2.2rem",
          marginBottom: "30px",
        }}
      >
        👤 My Profile
      </h2>

      <div
        style={{
          maxWidth: "600px",
          margin: "auto",
          background: "#1e293b",
          padding: "30px",
          borderRadius: "15px",
        }}
      >
        <label>Full Name</label>
        <input
          style={inputStyle}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          style={inputStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Phone Number</label>
        <input
          style={inputStyle}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <label>Location</label>
        <input
          style={inputStyle}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <label>Skills</label>
        <input
          style={inputStyle}
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />

        <label>LinkedIn</label>
        <input
          style={inputStyle}
          value={linkedin}
          onChange={(e) => setLinkedin(e.target.value)}
          placeholder="https://linkedin.com/in/..."
        />

        <label>GitHub</label>
        <input
          style={inputStyle}
          value={github}
          onChange={(e) => setGithub(e.target.value)}
          placeholder="https://github.com/..."
        />

        <button
          onClick={saveProfile}
          style={{
            width: "100%",
            padding: "14px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          💾 Save Profile
        </button>

        {saved && (
          <p
            style={{
              marginTop: "20px",
              color: "#22c55e",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            ✅ Profile Updated Successfully!
          </p>
        )}
      </div>
    </section>
  );
}

export default Profile;