export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-links">
        <a href="#" className="nav-link">Home</a>
        <a href="#" className="nav-link">About Us</a>
        <a href="#" className="nav-link">Product</a>
        <a href="#" className="nav-link">Contact Us</a>
      </div>
      <div className="navbar-logo">
        <span className="logo-text">Glamourama</span>
      </div>
      <button className="btn-signup">Sign Up</button>
    </nav>
  );
}
