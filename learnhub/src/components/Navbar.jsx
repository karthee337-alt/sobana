function Navbar({ onLogin }) {
  return (
    <nav className="navbar">
      <h2>LearnHub</h2>
      <button onClick={onLogin}>Get Started</button>
    </nav>
  );
}
export default Navbar;