import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-brand">AlternanceTracker</div>
      <nav className="navbar-links">
        <NavLink to="/board" className={({ isActive }) => (isActive ? "active" : "")}>
          Tableau
        </NavLink>
      </nav>
      <div className="navbar-user">
        {user && <span className="navbar-email">{user.email}</span>}
        <button className="link-button" onClick={logout}>
          Déconnexion
        </button>
      </div>
    </header>
  );
}
