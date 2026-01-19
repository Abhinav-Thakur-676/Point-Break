import React from "react";
import { Link } from "react-router-dom";
import "../styles/main.css"; // optional, if you add CSS later

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>The Point Break</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/hotels">Hotels</Link>
        <Link to="/vehicles">Vehicles</Link>
        <Link to="/destinations">Destinations</Link>
      </div>
    </nav>
  );
};

export default Navbar;
