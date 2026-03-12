import { NavLink } from 'react-router-dom';

function Navbar({ darkMode, onToggleMode }) {
  return (
    <nav className="dashboard-navbar">
      <div className="navbar-brand">
        <span className="brand-icon">📊</span>
        <span className="brand-name">Client<span className="brand-accent">Dashboard</span></span>
      </div>
      <div className="navbar-links">
        <NavLink to="/dashboard" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          🏠 Dashboard
        </NavLink>
        <NavLink to="/clients" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          👥 Clients
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
          ℹ️ About
        </NavLink>
      </div>
      <div className="navbar-info">
        <span className="navbar-badge">React Router</span>
        <span className="navbar-badge">Axios</span>
        <button className="mode-toggle" onClick={onToggleMode}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
