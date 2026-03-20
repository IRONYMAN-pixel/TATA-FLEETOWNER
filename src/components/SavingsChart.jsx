import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { weeklySavings, monthlySavings } from "../data/mockData";

function fmt(n) {
  return `₹${n.toLocaleString("en-IN")}`;
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="tooltip-label">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: {p.name === "savings" ? fmt(p.value) : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function SavingsChart() {
  return (
    <section className="chart-section">
      <div className="chart-grid">
        {/* Weekly bar chart */}
        <div className="chart-card">
          <h2 className="chart-title">📊 Daily Savings — This Week</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weeklySavings} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 13, fill: "#555" }} />
              <YAxis
                tickFormatter={(v) => `₹${(v / 1000).toFixed(1)}k`}
                tick={{ fontSize: 12, fill: "#555" }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="savings" name="savings" fill="#00b894" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly line chart */}
        <div className="chart-card">
          <h2 className="chart-title">📈 Monthly Savings Trend</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthlySavings} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 13, fill: "#555" }} />
              <YAxis
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                tick={{ fontSize: 12, fill: "#555" }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line
                type="monotone"
                dataKey="savings"
                name="savings"
                stroke="#0984e3"
                strokeWidth={3}
                dot={{ r: 5, fill: "#0984e3" }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
