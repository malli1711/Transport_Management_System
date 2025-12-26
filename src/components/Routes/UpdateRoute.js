import { useState } from "react";
import { api } from "../../api/api";
import {
  inputStyle,
  labelStyle,
  buttonStyle,
  routeCard
} from "../../styles/ui";

export default function UpdateRoute({ route, onUpdated }) {
  const [routeName, setRouteName] = useState(route.route_name);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const update = async () => {
    setErr("");
    setMsg("");

    if (!routeName) {
      setErr("Route name required");
      return;
    }

    try {
      const res = await api.updateRoute(route.route_id, {
        route_name: routeName,
      });

      const data = await res.json();

      if (!res.ok) {
        setErr(data.error || "Update failed");
        return;
      }

      alert("Route updated successfully");
      onUpdated(); 

    } catch {
      setErr("Server error");
    }
  };

  return (
    <div style={{ ...routeCard, marginTop: 30 }}>
      <h3>Update Route</h3>

      {err && <p style={{ color: "red" }}>{err}</p>}
      {msg && <p style={{ color: "green" }}>{msg}</p>}

      <label style={labelStyle}>Route ID</label>
      <input style={inputStyle} value={route.route_id} disabled />

      <label style={labelStyle}>Route Name</label>
      <input
        style={inputStyle}
        value={routeName}
        onChange={(e) => setRouteName(e.target.value)}
      />

      <button style={buttonStyle} onClick={update}>
        Update Route
      </button>
    </div>
  );
}
