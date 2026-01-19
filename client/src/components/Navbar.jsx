import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div style={{ padding: "20px", background: "black", color: "white" }}>
      <Link to="/" style={{ marginRight: "15px" }}>
        Home
      </Link>
      <Link to="/login" style={{ marginRight: "15px" }}>
        Login
      </Link>
      <Link to="/register" style={{ marginRight: "15px" }}>
        Register
      </Link>
      <Link to="/profile">Profile</Link>
    </div>
  );
};

export default Navbar;
