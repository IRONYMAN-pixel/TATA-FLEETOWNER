import { todayStats } from "../data/mockData";

function fmt(n) {
  return n.toLocaleString("en-IN");
}

export default function DailySavingsHero() {
  return (
    <section className="hero-section">
      <div className="hero-date">{todayStats.date}</div>

      <div className="hero-main">
        <div className="hero-label">Today&apos;s Net Savings</div>
        <div className="hero-amount">
          <span className="rupee">₹</span>
          {fmt(todayStats.netSavings)}
        </div>
        <div className="hero-subtitle">
          vs diesel vehicle of same capacity
        </div>
      </div>

      <div className="hero-pills">
        <div className="pill pill-green">
          <span className="pill-icon">⛽</span>
          <div>
            <div className="pill-label">Fuel cost avoided</div>
            <div className="pill-value">₹{fmt(todayStats.fuelCostSaved)}</div>
          </div>
        </div>

        <div className="pill pill-blue">
          <span className="pill-icon">⚡</span>
          <div>
            <div className="pill-label">Energy cost (charging)</div>
            <div className="pill-value">₹{fmt(todayStats.energyCost)}</div>
          </div>
        </div>

        <div className="pill pill-teal">
          <span className="pill-icon">🌿</span>
          <div>
            <div className="pill-label">CO₂ saved today</div>
            <div className="pill-value">{fmt(todayStats.co2SavedKg)} kg</div>
          </div>
        </div>
      </div>
    </section>
  );
}
