import React, { useState } from "react";
import { inputStyle, labelStyle, buttonStyle } from "../../styles/ui";
import { api } from "../../api/api";

export default function UpdateStop() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const update = async () => {
    setMsg("");
    if (!id || !name) {
      setMsg("Please provide Stop ID and new name");
      return;
    }

    const res = await api.updateStop(id, { stops_name: name });
    if (!res.ok) {
      setMsg("Failed to update stop");
      return;
    }

    setMsg("Stop updated successfully ");
    setId("");
    setName("");
  };

  return (
    <>
      <h3>Update Stop</h3>

      <label style={labelStyle}>Stop ID</label>
      <input style={inputStyle} placeholder="Stop ID" value={id} onChange={(e) => setId(e.target.value)} />

      <label style={labelStyle}>New Name</label>
      <input style={inputStyle} placeholder="New Name" value={name} onChange={(e) => setName(e.target.value)} />

      <button style={buttonStyle} onClick={update}>Update</button>

      {msg && <p style={{ marginTop: 10 }}>{msg}</p>}
    </>
  );
}
