import React, { useState } from "react";
import { api } from "../../api/api";
import { inputStyle, labelStyle, buttonStyle } from "../../styles/ui";

export default function AddRoute() {
  const [routeId, setRouteId] = useState("");
  const [routeName, setRouteName] = useState("");
  const [msg, setMsg] = useState("");

  const submitRoute = async () => {
    setMsg("");

    if (!routeId || !routeName) {
      setMsg("Please provide both Route ID and Route Name");
      return;
    }

    const res = await api.createRoute({
      route_id: routeId,
      route_name: routeName,
    });

    let data = {};
    try {
      data = await res.json();
    } catch (e) {
      /* ignore */
    }

    if (!res.ok) return setMsg(data.error || "Failed to create route");

    alert("Route added successfully ");
    setRouteId("");
    setRouteName("");
  };

  return (
    <>
      <label style={labelStyle}>Route ID</label>
      <input
        style={inputStyle}
        value={routeId}
        onChange={(e) => setRouteId(e.target.value)}
      />

      <label style={labelStyle}>Route Name</label>
      <input
        style={inputStyle}
        value={routeName}
        onChange={(e) => setRouteName(e.target.value)}
      />

      <button style={buttonStyle} onClick={submitRoute}>
        Save Route
      </button>

      {msg && <p style={{ marginTop: 10 }}>{msg}</p>}
    </>
  );
}
