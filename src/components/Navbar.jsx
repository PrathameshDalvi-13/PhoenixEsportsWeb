import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Phoenix Esports</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/teams">Teams</Link></li>
        <li><Link to="/players">Players</Link></li>
        <li><Link to="/tournaments">Tournaments</Link></li>

        <li><Link to="/about">About</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
