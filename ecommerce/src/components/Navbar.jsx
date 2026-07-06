import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px" }}>
      <Link to="/">Shop</Link>
      <Link to="/cart">Cart({cartCount})</Link>
      <Link to="/orders">Orders</Link>
    </nav>
  );
}

export default Navbar;