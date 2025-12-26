import React, { useState } from "react";
import { api } from "../../api/api";
import { inputStyle, buttonStyle } from "../../styles/ui";
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

const container = {
  maxWidth: "800px",
  margin: "20px auto",
  padding: "20px",
  background: "#fff",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
};

const header = {
  fontSize: "22px",
  fontWeight: "bold",
  marginBottom: "15px",
  color: "#1976d2"
};

const formRow = {
  display: "flex",
  gap: "15px",
  alignItems: "center"
};

const chartBox = {
  marginTop: "20px",
  padding: "15px",
  height: "320px",
  border: "1px solid #ddd",
  borderRadius: "6px",
  background: "#fafafa"
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx) => `${ctx.raw} KM`
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      title: {
        display: true,
        text: "Distance (KM)"
      }
    },
    x: {
      title: {
        display: true,
        text: "Route Used"
      },
      ticks: {
        maxRotation: 30,
        minRotation: 30
      }
    }
  }
};

export default function EmployeeGraph() {
  const [empId, setEmpId] = useState("");
  const [rows, setRows] = useState([]);

  const load = async () => {
    if (!empId) {
      alert("Please enter Employee ID");
      return;
    }

    try {
      const json = await api.employeeGraph(empId); 

      if (!json.data || json.data.length === 0) {
        alert("No travel data found for this employee");
        setRows([]);
        return;
      }

      setRows(json.data);
    } catch (err) {
      alert("Failed to load employee graph");
      setRows([]);
    }
  };

  const chartData = {
    labels: rows.map(r => r.route),
    datasets: [
      {
        label: "Distance (KM)",
        data: rows.map(r => r.distance),
        backgroundColor: "#1976d2",
        barThickness: 60,
        maxBarThickness: 70
      }
    ]
  };

  return (
    <div style={container}>
      <div style={header}>Employee Route Usage</div>

      <div style={formRow}>
        <input
          style={inputStyle}
          placeholder="Employee ID"
          value={empId}
          onChange={(e) => setEmpId(e.target.value)}
        />
        <button style={buttonStyle} onClick={load}>
          Show Graph
        </button>
      </div>

      {rows.length > 0 && (
        <div style={chartBox}>
          <Bar data={chartData} options={chartOptions} />
        </div>
      )}
    </div>
  );
}
