import { useEffect, useState } from "react";
import { api } from "../../api/api";

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: 20
};

const thStyle = {
  border: "1px solid #ddd",
  padding: 10,
  background: "#f4f4f4",
  textAlign: "left"
};

const tdStyle = {
  border: "1px solid #ddd",
  padding: 10
};

export default function ViewEmployees() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.getEmployees().then(setData);
  }, []);

  return (
    <div>
      <h2>Employees</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Employee ID</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((e) => (
            <tr key={e.emp_id}>
              <td style={tdStyle}>{e.emp_id}</td>
              <td style={tdStyle}>{e.name}</td>
              <td style={tdStyle}>
                <span
                  style={{
                    color: e.option_status === "on" ? "green" : "red",
                    fontWeight: "bold"
                  }}
                >
                  {e.option_status === "on" ? "ON" : "OFF"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
