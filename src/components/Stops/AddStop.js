import React, { useState } from "react";
import { api } from "../../api/api";
import { inputStyle, labelStyle, buttonStyle } from "../../styles/ui";

export default function AddStop() {
  const [stopId, setStopId] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async () => {
    setMsg("");

    if (!stopId || !name) {
      setMsg("Please fill both fields");
      return;
    }

    const res = await api.createStop({ stop_id: stopId, stops_name: name });
    let data = {};
    try { data = await res.json(); } catch (e) { }

    if (!res.ok) return setMsg(data.error || "Failed to add stop");

    setMsg("Stop added successfully ");
    setStopId("");
    setName("");
  };

  return (
    <>
      <h3>Add Stop</h3>

      <label style={labelStyle}>Stop ID</label>
      <input style={inputStyle} placeholder="Stop ID" value={stopId} onChange={(e) => setStopId(e.target.value)} />

      <label style={labelStyle}>Stop Name</label>
      <input style={inputStyle} placeholder="Stop Name" value={name} onChange={(e) => setName(e.target.value)} />

      <button style={buttonStyle} onClick={submit}>Save</button>

      {msg && <p style={{ marginTop: 10 }}>{msg}</p>}
    </>
  );
}
