import { useNavigate, useLocation, Outlet } from "react-router-dom";

export default function HomeGraph() {
  const navigate = useNavigate();
  const location = useLocation();

  const isEmployee = location.pathname.includes("/graphs/employee");
  const isTransport = location.pathname.includes("/graphs/transport");

  const btn = {
    padding: "10px 22px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    background: "#1976d2",
    color: "#fff",
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Graphs</h2>

      {/* BUTTON BAR */}
      <div style={{ marginBottom: 20 }}>
        {/* Initially show both */}
        {!isEmployee && !isTransport && (
          <>
            <button style={btn} onClick={() => navigate("employee")}>
              Employee Graph
            </button>

            <button
              style={{ ...btn, marginLeft: 12 }}
              onClick={() => navigate("transport")}
            >
              Transport Usage Graph
            </button>
          </>
        )}

        {/* When Employee graph active → show Transport button */}
        {isEmployee && (
          <button style={btn} onClick={() => navigate("transport")}>
            Transport Usage Graph
          </button>
        )}

        {/* When Transport graph active → show Employee button */}
        {isTransport && (
          <button style={btn} onClick={() => navigate("employee")}>
            Employee Graph
          </button>
        )}
      </div>

      {/* GRAPH CONTENT */}
      <Outlet />
    </div>
  );
}
