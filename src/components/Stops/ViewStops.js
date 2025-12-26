import React, { useEffect, useState } from "react";
import { api } from "../../api/api";
import { tableStyle, thStyle, tdStyle } from "../../styles/ui";

export default function ViewStops() {
  const [stops, setStops] = useState([]);

  useEffect(() => {
    api.getStops().then(setStops).catch(() => setStops([]));
  }, []);

  return (
    <table style={tableStyle}>
      <thead>
        <tr>
          <th style={thStyle}>Stop ID</th>
          <th style={thStyle}>Stop Name</th>
        </tr>
      </thead>
      <tbody>
        {stops.map((s) => (
          <tr key={s.stop_id}>
            <td style={tdStyle}>{s.stop_id}</td>
            <td style={tdStyle}>{s.stops_name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
