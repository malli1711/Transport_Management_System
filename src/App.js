import { Routes, Route, Link, Navigate, Outlet } from "react-router-dom";

import EmployeeHome from "./components/Employee/EmployeeHome";
import RouteHome from "./components/Routes/RouteHome";
import StopHome from "./components/Stops/StopHome";
import FindRoute from "./components/Finder/FindRoute";

import HomeGraph from "./components/Graphs/HomeGraph";
import EmployeeGraph from "./components/Graphs/EmployeeGraph";
import TransportUsageGraph from "./components/Graphs/TransportUsageGraph";

function TransportLayout() {
  const nav = {
    background: "#1976d2",
    padding: 15,
    display: "flex",
    gap: 20,
  };

  const link = {
    color: "#fff",
    fontWeight: "bold",
    textDecoration: "none",
  };

  return (
    <>
      <div style={nav}>
        <Link style={link} to="employees">Employees</Link>
        <Link style={link} to="routes">Routes</Link>
        <Link style={link} to="stops">Stops</Link>
        <Link style={link} to="find">Find Route</Link>
        <Link style={link} to="graphs">Graphs</Link>
      </div>

      <Outlet />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/transport-management-system/employees" />}
      />

      <Route
        path="/transport-management-system"
        element={<TransportLayout />}
      >
        <Route path="employees" element={<EmployeeHome />} />
        <Route path="routes" element={<RouteHome />} />
        <Route path="stops" element={<StopHome />} />
        <Route path="find" element={<FindRoute />} />

        <Route path="graphs" element={<HomeGraph />}>
          <Route index element={<EmployeeGraph />} />
          <Route path="employee" element={<EmployeeGraph />} />
          <Route path="transport" element={<TransportUsageGraph />} />
        </Route>

      </Route>
    </Routes>
  );
}
