import React, { useState } from "react";
import AddStop from "./AddStop";
import ViewStops from "./ViewStops";
import UpdateStop from "./UpdateStop";
import {
  pageContainer,
  buttonStyle,
  card,          
} from "../../styles/ui";

export default function StopHome() {
  const [screen, setScreen] = useState("");

  return (
    <div style={pageContainer}>
      <h2>Stops Management</h2>

      <div style={{ marginBottom: 20 }}>
        <button style={buttonStyle} onClick={() => setScreen("add")}>
          Add Stop
        </button>

        <button style={buttonStyle} onClick={() => setScreen("view")}>
          View Stops
        </button>

        <button style={buttonStyle} onClick={() => setScreen("update")}>
          Update Stop
        </button>
      </div>

      <div style={card}>
        {screen === "add" && <AddStop />}
        {screen === "view" && <ViewStops />}
        {screen === "update" && <UpdateStop />}
      </div>
    </div>
  );
}
