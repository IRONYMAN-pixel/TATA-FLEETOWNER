import { todayStats } from "../data/mockData";

const TREES_PER_KG_CO2 = 1 / 21; // 1 tree absorbs ~21 kg CO2/year

export default function EcoPanel() {
  const trees = Math.round(todayStats.co2SavedKg * TREES_PER_KG_CO2 * 365);

  return (
    <section className="eco-section">
      <div className="eco-card">
        <div className="eco-icon">🌍</div>
        <div className="eco-content">
          <h3 className="eco-title">Green Impact — Today</h3>
          <div className="eco-metrics">
            <div className="eco-metric">
              <span className="eco-value">{todayStats.co2SavedKg} kg</span>
              <span className="eco-label">CO₂ not emitted</span>
            </div>
            <div className="eco-divider" />
            <div className="eco-metric">
              <span className="eco-value">{trees}+</span>
              <span className="eco-label">equivalent trees planted / year</span>
            </div>
            <div className="eco-divider" />
            <div className="eco-metric">
              <span className="eco-value">{todayStats.totalDistanceKm} km</span>
              <span className="eco-label">zero-emission kilometres</span>
            </div>
          </div>
          <p className="eco-note">
            Tata Ace EV produces <strong>0 g/km</strong> direct emissions vs.
            ~210 g/km for a diesel Ace.
          </p>
        </div>
      </div>
    </section>
  );
}
