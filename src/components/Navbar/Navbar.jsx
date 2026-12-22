import "./Navbar.css";
import IMgLogo from "./rent.png";
import { Link, useNavigate } from "react-router";

function Navbar() {
  const navigate = useNavigate();
  return (
    <div className="navbar">
      <div className="brand-container" onClick={() => navigate("/")}>
      <img src={IMgLogo} alt="EasyRent Logo" className="Navbar-logo" />
      <h2>
        <span className="brand-name-1">Ren</span>
        <span className="brand-name-2">tora</span>
      </h2>
      </div>
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/properties" className="nav-link">Properties</Link>
       <Link to="/about" className="nav-link">About Us</Link>
        <Link to="/contact" className="nav-link">Contact Us</Link>

    </div>
  );
}

export default Navbar
