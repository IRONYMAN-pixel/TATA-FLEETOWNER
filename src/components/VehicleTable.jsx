import { vehicleData } from "../data/mockData";

function fmt(n) {
  return n.toLocaleString("en-IN");
}

function BatteryBar({ pct }) {
  const color =
    pct >= 60 ? "#00b894" : pct >= 30 ? "#fdcb6e" : "#d63031";
  return (
    <div className="battery-wrap">
      <div className="battery-track">
        <div
          className="battery-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="battery-pct" style={{ color }}>{pct}%</span>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    active: { label: "On Road", cls: "badge-active" },
    charging: { label: "Charging", cls: "badge-charging" },
    idle: { label: "Idle", cls: "badge-idle" },
  };
  const { label, cls } = map[status] || { label: status, cls: "" };
  return <span className={`status-badge ${cls}`}>{label}</span>;
}

export default function VehicleTable() {
  return (
    <section className="vehicle-section">
      <h2 className="section-title">🚛 Vehicle-wise Breakdown</h2>
      <div className="table-wrapper">
        <table className="vehicle-table">
          <thead>
            <tr>
              <th>Vehicle ID</th>
              <th>Driver</th>
              <th>Status</th>
              <th>Trips</th>
              <th>Distance</th>
              <th>Today&apos;s Saving</th>
              <th>Battery</th>
            </tr>
          </thead>
          <tbody>
            {vehicleData.map((v) => (
              <tr key={v.id}>
                <td className="vehicle-id">{v.id}</td>
                <td>{v.driver}</td>
                <td>
                  <StatusBadge status={v.status} />
                </td>
                <td className="center">{v.trips}</td>
                <td className="center">{fmt(v.distanceKm)} km</td>
                <td className="saving-cell">
                  {v.savings > 0 ? `₹${fmt(v.savings)}` : "—"}
                </td>
                <td>
                  <BatteryBar pct={v.batteryPct} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
