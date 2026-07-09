function ApplicationTracker() {
  return (
    <section
      style={{
        background: "#111827",
        color: "white",
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>
        📋 Application Tracker
      </h2>

      <table
        style={{
          width: "90%",
          margin: "auto",
          borderCollapse: "collapse",
          background: "#1f2937",
        }}
      >
        <thead>
          <tr>
            <th style={{ padding: "15px", border: "1px solid gray" }}>
              Company
            </th>
            <th style={{ padding: "15px", border: "1px solid gray" }}>
              Role
            </th>
            <th style={{ padding: "15px", border: "1px solid gray" }}>
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              Google
            </td>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              Software Engineer
            </td>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              ✅ Applied
            </td>
          </tr>

          <tr>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              Microsoft
            </td>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              Frontend Developer
            </td>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              🟡 Interview
            </td>
          </tr>

          <tr>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              Infosys
            </td>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              Data Analyst
            </td>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              ⏳ Pending
            </td>
          </tr>

          <tr>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              TCS
            </td>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              React Developer
            </td>
            <td style={{ padding: "15px", border: "1px solid gray" }}>
              ❌ Rejected
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

export default ApplicationTracker;