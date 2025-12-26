import React, { useState } from "react";
import { api } from "../../api/api";
import { inputStyle, buttonStyle } from "../../styles/ui";
import { Bar } from "react-chartjs-2";

export default function TransportUsageGraph() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [rows, setRows] = useState([]);

  const today = new Date().toISOString().split("T")[0];

  const load = async () => {
    if (!start || !end) {
      alert("Select start and end dates");
      return;
    }

    const json = await api.transportUsage(start, end);

    if (!json.data || json.data.length === 0) {
      alert("No transport usage found");
      setRows([]);
      return;
    }

    setRows(json.data);
  };

  /* ---- STYLES ---- */
  const card = {
    maxWidth: 800,
    margin: "30px auto",
    padding: 24,
    background: "#fff",
    borderRadius: 10,
    boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
  };

  const formBox = {
    maxWidth: 420,
    margin: "0 auto 20px",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  };
  const header = {
  fontSize: "22px",
  fontWeight: "bold",
  marginBottom: "15px",
  color: "#1976d2"
};

  return (
    <div style={card}>
      <h3 style={header}>Transport Usage (Route-wise)</h3>

      {/* FORM */}
      <div style={formBox}>
        <input
          type="date"
          style={inputStyle}
          value={start}
          max={today}
          onChange={e => setStart(e.target.value)}
        />

        <input
          type="date"
          style={inputStyle}
          value={end}
          max={today}
          onChange={e => setEnd(e.target.value)}
        />

        <button
          style={{ ...buttonStyle, alignSelf: "flex-start" }}
          onClick={load}
        >
          Show
        </button>
      </div>

      {rows.length > 0 && (
        <div style={{ height: 350 }}>
          <Bar
            data={{
              labels: rows.map(r => r.route),
              datasets: [
                {
                  label: "Employees",
                  data: rows.map(r => r.total_employees),
                  backgroundColor: "#1976d2",
                },
                {
                  label: "Distance (KM)",
                  data: rows.map(r => r.total_distance),
                  backgroundColor: "#4caf50",
                },
              ],
            }}
            options={{ responsive: true, maintainAspectRatio: false }}
          />
        </div>
      )}
    </div>
  );
}
