import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#222" }}>
      <Link to="/" style={{ color: "white" }}>Dashboard</Link>
      <Link to="/reports" style={{ color: "white" }}>Reports</Link>
      <Link to="/settings" style={{ color: "white" }}>Settings</Link>
    </nav>
  );
}

export default Navbar;