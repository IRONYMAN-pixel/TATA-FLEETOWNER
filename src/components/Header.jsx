import { fleetOwner } from "../data/mockData";

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="brand-logo">
            <span className="brand-tata">TATA</span>
            <span className="brand-ev">ACE EV</span>
          </div>
          <div className="brand-sub">Fleet Owner Portal</div>
        </div>

        <div className="header-owner">
          <div className="owner-avatar">
            {fleetOwner.name.charAt(0)}
          </div>
          <div className="owner-info">
            <div className="owner-name">{fleetOwner.name}</div>
            <div className="owner-meta">
              🏙️ {fleetOwner.city} &nbsp;|&nbsp; 🆔 {fleetOwner.fleetId}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
