import Header from "./components/Header";
import DailySavingsHero from "./components/DailySavingsHero";
import StatCards from "./components/StatCards";
import SavingsChart from "./components/SavingsChart";
import VehicleTable from "./components/VehicleTable";
import EcoPanel from "./components/EcoPanel";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <DailySavingsHero />
        <StatCards />
        <SavingsChart />
        <VehicleTable />
        <EcoPanel />
      </main>
      <footer className="footer">
        <p>
          Tata Ace EV Fleet Dashboard &copy; {new Date().getFullYear()} &nbsp;|&nbsp;
          Data refreshes every 15 minutes
        </p>
      </footer>
    </div>
  );
}
