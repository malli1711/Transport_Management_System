import { useState } from "react";
import { api } from "../../api/api";
import {
  inputStyle,
  labelStyle,
  buttonStyle,
  pageContainer,
  pageTitle
} from "../../styles/ui";

export default function AddEmployee() {
  const [emp_id, setId] = useState("");
  const [name, setName] = useState("");
  const [option_status, setStatus] = useState("on");

  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const clearForm = () => {
    setId("");
    setName("");
    setStatus("on");
  };

  const submit = async () => {
    setMsg("");
    setErr("");

    if (!emp_id || !name) {
      setErr("Please fill all fields");
      return;
    }

    try {
      const res = await api.createEmployee({
        emp_id,
        name,
        option_status,
      });

      const data = await res.json();

      if (!res.ok) {
        setErr(data.error || "Employee ID already exists");
        clearForm();
        return;
      }

      alert("Employee created successfully");
      clearForm();

    } catch {
      setErr("Server error. Please try again.");
      clearForm();
    }
  };

  return (
    <div style={pageContainer}>
      <h2 style={pageTitle}>Add Employee</h2>

      {err && <p style={{ color: "red" }}>{err}</p>}

      {msg && <p style={{ color: "green" }}>{msg}</p>}

      <label style={labelStyle}>Employee ID</label>
      <input
        style={inputStyle}
        value={emp_id}
        onChange={(e) => setId(e.target.value)}
      />

      <label style={labelStyle}>Name</label>
      <input
        style={inputStyle}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label style={labelStyle}>Status</label>
      <select
        style={inputStyle}
        value={option_status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="on">ON</option>
        <option value="off">OFF</option>
      </select>

      <button style={buttonStyle} onClick={submit}>
        Save
      </button>
    </div>
  );
}
