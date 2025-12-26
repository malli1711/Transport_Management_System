import React, { useState } from "react";
import {
  pageContainer,
  pageTitle,
  inputStyle,
  labelStyle,
  buttonStyle,
  routeCard
} from "../../styles/ui";
import { api } from "../../api/api";

export default function UpdateEmployee() {
  const [empId, setEmpId] = useState("");
  const [emp, setEmp] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");


  const fetchEmployee = async () => {
    setErr("");
    setMsg("");
    setEmp(null);

    if (!empId) {
      setErr("Please enter employee ID");
      return;
    }

    try {
      const res = await api.getEmployeeById(empId);

      if (!res.ok) {
        setErr("Employee not found");
        return;
      }

      const data = await res.json();
      setEmp(data);
    } catch {
      setErr("Server error");
    }
  };


  const updateEmployee = async () => {
    setErr("");
    setMsg("");

    try {
      const res = await api.updateEmployee(empId, {
        name: emp.name,
        option_status: emp.option_status
      });

      const data = await res.json();

      if (!res.ok) {
        setErr(data.error || "Update failed");
        return;
      }

      alert("✅ Employee updated successfully");
    } catch {
      setErr("Server error");
    }
  };

  return (
    <div style={pageContainer}>
      <h2 style={pageTitle}>Update Employee</h2>

      <label style={labelStyle}>Employee ID</label>
      <input
        style={inputStyle}
        value={empId}
        onChange={(e) => setEmpId(e.target.value)}
      />

      <button style={buttonStyle} onClick={fetchEmployee}>
        Fetch Employee
      </button>

      {err && <p style={{ color: "red" }}>{err}</p>}
      {msg && <p style={{ color: "green" }}>{msg}</p>}

      {emp && (
        <div style={{ marginTop: 20 }}>
          <div style={routeCard}>
            <label style={labelStyle}>Name</label>
            <input
              style={inputStyle}
              value={emp.name}
              onChange={(e) =>
                setEmp({ ...emp, name: e.target.value })
              }
            />

            <label style={labelStyle}>Option Status</label>
            <select
              style={inputStyle}
              value={emp.option_status}
              onChange={(e) =>
                setEmp({ ...emp, option_status: e.target.value })
              }
            >
              <option value="on">ON</option>
              <option value="off">OFF</option>
            </select>

            <button
              style={{ ...buttonStyle, marginTop: 10 }}
              onClick={updateEmployee}
            >
              Update Employee
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
