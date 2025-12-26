import { useEffect, useState } from "react";
import { api } from "../../api/api";
import { routeCard, buttonStyle } from "../../styles/ui";

export default function ViewRoutes({ onEdit }) {
  const [routes, setRoutes] = useState([]);

  useEffect(() => {
    api.getRoutes().then(setRoutes);
  }, []);

  return (
    <>
      <h3>Routes List</h3>

      {routes.map((r) => (
        <div key={r.route_id} style={routeCard}>
          <p><b>ID:</b> {r.route_id}</p>
          <p><b>Name:</b> {r.route_name}</p>

          <button
            style={buttonStyle}
            onClick={() => onEdit(r)}
          >
            Update
          </button>
        </div>
      ))}
    </>
  );
}
