# Tata Ace EV — Fleet Owner Dashboard

A web dashboard for **Tata Ace EV fleet owners** to track their daily savings compared to diesel vehicles — inspired by the driver earnings screens of Swiggy and Zomato.

## Features

- **Daily Savings Hero** — Prominently displays today's net savings (fuel cost avoided minus charging cost)
- **Stat Cards** — Active vehicles, trips, distance, per-trip savings, weekly total, and monthly projection
- **Savings Charts** — Bar chart of daily savings for the week + 6-month line trend (powered by Recharts)
- **Vehicle-wise Breakdown** — Table with driver, status (On Road / Charging / Idle), trips, distance, today's savings, and live battery bar
- **Green Impact Panel** — CO₂ not emitted, equivalent trees planted, and zero-emission kilometres

## Cost Model

| Metric | Diesel Ace | Tata Ace EV |
|--------|-----------|-------------|
| Energy cost per km | ₹4.20 (₹90/l @ 14 km/l) | ₹0.80 (10 kWh/100 km @ ₹8/kWh) |
| **Net saving per km** | — | **₹3.40** |

## Getting Started

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build
npm run preview   # preview production build
```

## Tech Stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- [Recharts](https://recharts.org/) for savings charts
- Pure CSS (no UI framework) with responsive mobile-first layout
