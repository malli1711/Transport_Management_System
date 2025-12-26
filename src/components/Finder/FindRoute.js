import { useEffect, useState } from "react";
import { api } from "../../api/api";
import {pageContainer,pageTitle,inputStyle,labelStyle,buttonStyle,routeCard} from "../../styles/ui";

export default function FindRoute() {
  const [empId, setEmpId] = useState("");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [stops, setStops] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [loading, setLoading] = useState(false);   
  const [booking, setBooking] = useState(false);
  
  
  const resetForm = () => {
  setEmpId("");
  setSource("");
  setDestination("");
  setRoutes([]);
};

  useEffect(() => {
    api.getStops().then(setStops);
  }, []);

  const searchRoutes = async () => {
    if (!empId || !source || !destination) {
      alert("Please fill all fields");
      return;
    }

    if (loading) return; 

    setLoading(true);
    setRoutes([]);

    try {
      const res = await api.findRoute({
        emp_id: empId,
        source,
        destination
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to find routes");
        return;
      }

      setRoutes(data.possible_routes || []);
    } catch (err) {
      alert("Request interrupted. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const bookRoute = async (route) => {
    if (booking) return;

    setBooking(true);

    const payload = {
      emp_id: empId,
      route: {
        source,
        destination,
        segments: route.segments,
        journey_start: route.journey_start,
        journey_end: route.journey_end,
        total_distance: route.total_distance,
        total_time: route.total_time
      }
    };

    try {
      const res = await api.bookRoute(payload);
      const data = await res.json();

      if (!res.ok) {
        alert(data.error);
        return;
      }

      alert(data.message);
      setRoutes([]);
    } catch {
      alert("Booking failed. Try again.");
    } finally {
      setBooking(false);
    }
    resetForm();
  };

  const cancelTransport = async () => {
    if (!empId) {
      alert("Enter Employee ID");
      return;
    }

    try {
      const res = await api.cancelTransport(empId);
      const data = await res.json();
      alert(data.message || data.error);
      setRoutes([]);
    } catch {
      alert("Cancel failed");
    }
  };

  return (
    <div style={pageContainer}>
      <h2 style={pageTitle}>Find Transport Route</h2>

      <label style={labelStyle}>Employee ID</label>
      <input
        style={inputStyle}
        value={empId}
        onChange={e => setEmpId(e.target.value)}
      />

      <label style={labelStyle}>Source</label>
      <select
        style={inputStyle}
        value={source}
        onChange={e => setSource(e.target.value)}
      >
        <option value="">Select</option>
        {stops.map(s => (
          <option key={s.stop_id} value={s.stops_name}>
            {s.stops_name}
          </option>
        ))}
      </select>

      <label style={labelStyle}>Destination</label>
      <select
        style={inputStyle}
        value={destination}
        onChange={e => setDestination(e.target.value)}
      >
        <option value="">Select</option>
        {stops.map(s => (
          <option key={s.stop_id} value={s.stops_name}>
            {s.stops_name}
          </option>
        ))}
      </select>

      <button
        style={buttonStyle}
        onClick={searchRoutes}
        disabled={loading}
      >
        {loading ? "Finding Routes..." : "Find Routes"}
      </button>

      <button
        style={buttonStyle}
        onClick={cancelTransport}
        disabled={loading || booking}
      >
        Cancel Transport
      </button>

      {routes.map((r, i) => (
        <div key={i} style={routeCard}>
          <h4>Route Option {i + 1}</h4>

          <p><b>Stops:</b> {r.path.join(" → ")}</p>
          <p><b>Journey:</b> {r.journey_start} → {r.journey_end}</p>
          <p>
            <b>Distance:</b> {r.total_distance} km &nbsp;
            <b>Time:</b> {r.total_time} mins
          </p>

          <ul>
            {r.segments.map((s, idx) => (
              <li key={idx}>
                {s.from} → {s.to}<br />
                * {s.start_time} → {s.end_time}<br />
                * {s.message}
              </li>
            ))}
          </ul>

          <button
            style={buttonStyle}
            disabled={booking}
            onClick={() => bookRoute(r)}
          >
            {booking ? "Booking..." : "Book This Route"}
          </button>
        </div>
      ))}
    </div>
  );
}



