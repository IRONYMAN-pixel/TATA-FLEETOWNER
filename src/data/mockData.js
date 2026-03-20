// Mock data for Tata Ace EV Fleet Owner Dashboard

export const fleetOwner = {
  name: "Rajesh Kumar",
  fleetId: "TFL-2024-MH01",
  city: "Mumbai",
  totalVehicles: 8,
  activeVehicles: 6,
};

// Cost constants (in Indian Rupees per km)
export const DIESEL_COST_PER_KM_INR = 4.2;   // ₹ per km (diesel Ace ~ 14 km/l @ ₹90/l)
export const EV_COST_PER_KM_INR = 0.8;        // ₹ per km (Tata Ace EV @ ~10 kWh/100km, ₹8/kWh)
export const SAVINGS_PER_KM_INR = DIESEL_COST_PER_KM_INR - EV_COST_PER_KM_INR;

// Today's stats
export const todayStats = {
  date: new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
  totalDistanceKm: 432,
  totalTrips: 38,
  fuelCostSaved: Math.round(432 * DIESEL_COST_PER_KM_INR),
  energyCost: Math.round(432 * EV_COST_PER_KM_INR),
  netSavings: Math.round(432 * SAVINGS_PER_KM_INR),
  co2SavedKg: Math.round(432 * 0.21), // ~210g CO2/km for diesel
  avgSavingsPerTrip: Math.round((432 * SAVINGS_PER_KM_INR) / 38),
};

// Weekly savings (last 7 days)
export const weeklySavings = [
  { day: "Mon", savings: 1340, distance: 388, trips: 34 },
  { day: "Tue", savings: 1520, distance: 440, trips: 41 },
  { day: "Wed", savings: 1180, distance: 342, trips: 29 },
  { day: "Thu", savings: 1650, distance: 478, trips: 45 },
  { day: "Fri", savings: 1490, distance: 431, trips: 40 },
  { day: "Sat", savings: 1720, distance: 498, trips: 48 },
  { day: "Today", savings: todayStats.netSavings, distance: todayStats.totalDistanceKm, trips: todayStats.totalTrips },
];

export const weeklyTotalSavings = weeklySavings.reduce((s, d) => s + d.savings, 0);
export const monthlyProjectedSavings = Math.round(weeklyTotalSavings * 4.33);

// Per-vehicle breakdown
export const vehicleData = [
  { id: "MH01-TA-001", driver: "Amol Patil",  distanceKm: 72, trips: 7, savings: Math.round(72 * SAVINGS_PER_KM_INR), batteryPct: 68, status: "active" },
  { id: "MH01-TA-002", driver: "Suresh Yadav", distanceKm: 58, trips: 5, savings: Math.round(58 * SAVINGS_PER_KM_INR), batteryPct: 45, status: "active" },
  { id: "MH01-TA-003", driver: "Ramesh Gupta", distanceKm: 81, trips: 8, savings: Math.round(81 * SAVINGS_PER_KM_INR), batteryPct: 82, status: "active" },
  { id: "MH01-TA-004", driver: "Vikram Singh", distanceKm: 64, trips: 6, savings: Math.round(64 * SAVINGS_PER_KM_INR), batteryPct: 55, status: "active" },
  { id: "MH01-TA-005", driver: "Dinesh More",  distanceKm: 93, trips: 9, savings: Math.round(93 * SAVINGS_PER_KM_INR), batteryPct: 91, status: "active" },
  { id: "MH01-TA-006", driver: "Kiran Shinde", distanceKm: 64, trips: 3, savings: Math.round(64 * SAVINGS_PER_KM_INR), batteryPct: 30, status: "active" },
  { id: "MH01-TA-007", driver: "—",            distanceKm:  0, trips: 0, savings: 0,                              batteryPct: 100, status: "charging" },
  { id: "MH01-TA-008", driver: "—",            distanceKm:  0, trips: 0, savings: 0,                              batteryPct: 20,  status: "idle" },
];

// Monthly savings trend (last 6 months)
export const monthlySavings = [
  { month: "Oct", savings: 28400, distance: 8232, trips: 724 },
  { month: "Nov", savings: 31200, distance: 9043, trips: 796 },
  { month: "Dec", savings: 29800, distance: 8638, trips: 760 },
  { month: "Jan", savings: 33500, distance: 9710, trips: 855 },
  { month: "Feb", savings: 35100, distance: 10174, trips: 896 },
  { month: "Mar", savings: Math.round(weeklyTotalSavings * 3), distance: 12400, trips: 1092 },
];
