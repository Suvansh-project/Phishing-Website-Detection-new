import { Shield } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main">
        <a href="#home" className="brand">
          <Shield size={20} aria-hidden="true" />
          <span>PhishGuard</span>
        </a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </nav>
    </header>
  );
}
