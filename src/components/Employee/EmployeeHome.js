import { useState } from "react";
import AddEmployee from "./AddEmployee";
import ViewEmployees from "./ViewEmployees";
import UpdateEmployee from "./UpdateEmployee";
import { pageContainer, buttonStyle, pageTitle } from "../../styles/ui";

export default function EmployeeHome() {
  const [view, setView] = useState("");

  return (
    <div style={pageContainer}>
      <h2 style={pageTitle}>Employee Management</h2>

      <button style={buttonStyle} onClick={() => setView("add")}>Add Employee</button>
      <button style={buttonStyle} onClick={() => setView("view")}>View Employees</button>
      <button style={buttonStyle} onClick={() => setView("update")}>Update Employee</button>

      {view === "add" && <AddEmployee />}
      {view === "view" && <ViewEmployees />}
      {view === "update" && <UpdateEmployee />}
    </div>
  );
}
