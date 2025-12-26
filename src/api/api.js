const BASE = "http://localhost:8000";

export const api = {
getEmployees: () => fetch(`${BASE}/employees/`).then(r => r.json()),

getEmployeeById: (id) =>
  fetch(`${BASE}/employees/${id}/`),

createEmployee: (d) => fetch(`${BASE}/employees/create/`, {
  method: "POST",
  headers: {"Content-Type":"application/json"},
  body: JSON.stringify(d)
}),


updateEmployee: (id,d) => fetch(`${BASE}/employees/update/${id}/`, {
  method: "PUT",
  headers: {"Content-Type":"application/json"},
  body: JSON.stringify(d)
}),


  getRoutes: () => fetch(`${BASE}/routes/`).then(r => r.json()),

  createRoute: (d) => fetch(`${BASE}/routes/create/`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(d)
  }),


  updateRoute: (id,d) => fetch(`${BASE}/routes/update/${id}/`, {
    method: "PUT",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(d)
  }),


  getStops: () => fetch(`${BASE}/stops/`).then(r => r.json()),


  createStop: (data) =>
    fetch(`${BASE}/stops/create/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),


  updateStop: (id,d) => fetch(`${BASE}/stops/update/${id}/`, {
    method: "PUT",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(d)
  }),



  findRoute: (data) =>
    fetch(`${BASE}/find_routes/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }),


  bookRoute: (data) =>
    fetch(`${BASE}/book_route/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }),


  cancelTransport: (emp_id) =>
    fetch(`${BASE}/cancel_transport/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ emp_id })
    }),

    
employeeGraph: (empId) =>
  fetch(`${BASE}/graph/employee/${empId}/`)
    .then(res => res.json()),


transportUsage: (start, end) =>
  fetch(`${BASE}/transport-usage-graph/?start=${start}&end=${end}`)
    .then(res => res.json()),
};
