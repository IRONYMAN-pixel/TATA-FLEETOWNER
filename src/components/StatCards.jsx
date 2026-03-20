import { todayStats, fleetOwner, weeklyTotalSavings, monthlyProjectedSavings } from "../data/mockData";

function fmt(n) {
  return n.toLocaleString("en-IN");
}

const cards = [
  {
    icon: "🚚",
    label: "Active Vehicles",
    value: `${fleetOwner.activeVehicles} / ${fleetOwner.totalVehicles}`,
    sub: "on road today",
    color: "card-orange",
  },
  {
    icon: "📦",
    label: "Trips Completed",
    value: todayStats.totalTrips,
    sub: "deliveries today",
    color: "card-purple",
  },
  {
    icon: "🛣️",
    label: "Distance Covered",
    value: `${fmt(todayStats.totalDistanceKm)} km`,
    sub: "fleet total today",
    color: "card-blue",
  },
  {
    icon: "💰",
    label: "Savings / Trip",
    value: `₹${fmt(todayStats.avgSavingsPerTrip)}`,
    sub: "average per delivery",
    color: "card-green",
  },
  {
    icon: "📅",
    label: "This Week",
    value: `₹${fmt(weeklyTotalSavings)}`,
    sub: "total fleet savings",
    color: "card-teal",
  },
  {
    icon: "📈",
    label: "Monthly Projection",
    value: `₹${fmt(monthlyProjectedSavings)}`,
    sub: "estimated this month",
    color: "card-red",
  },
];

export default function StatCards() {
  return (
    <section className="stat-cards-section">
      <h2 className="section-title">Fleet Overview</h2>
      <div className="stat-cards-grid">
        {cards.map((c) => (
          <div key={c.label} className={`stat-card ${c.color}`}>
            <div className="stat-card-icon">{c.icon}</div>
            <div className="stat-card-body">
              <div className="stat-card-label">{c.label}</div>
              <div className="stat-card-value">{c.value}</div>
              <div className="stat-card-sub">{c.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
