import { useState } from "react";
import AddRoute from "./AddRoute";
import ViewRoutes from "./ViewRoutes";
import UpdateRoute from "./UpdateRoute";
import {
  pageContainer,
  pageTitle,
  buttonStyle,
} from "../../styles/ui";

export default function RouteHome() {
  const [screen, setScreen] = useState("");
  const [selectedRoute, setSelectedRoute] = useState(null);

  return (
    <div style={pageContainer}>
      <h2 style={pageTitle}>Route Management</h2>

      <div style={{ display: "flex", gap: 15, marginBottom: 20 }}>
        <button style={buttonStyle} onClick={() => setScreen("add")}>
          Add Route
        </button>

        <button style={buttonStyle} onClick={() => setScreen("view")}>
          View Routes
        </button>
      </div>

      {screen === "add" && <AddRoute />}

      {screen === "view" && (
        <ViewRoutes
          onEdit={(route) => {
            setSelectedRoute(route);
            setScreen("update");
          }}
        />
      )}

      {screen === "update" && selectedRoute && (
        <UpdateRoute
          route={selectedRoute}
          onUpdated={() => {
            setSelectedRoute(null);
            setScreen("view");
          }}
        />
      )}
    </div>
  );
}
