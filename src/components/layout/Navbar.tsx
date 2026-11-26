
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
} from "lucide-react";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `nav-link ${isActive ? "nav-link-active" : ""}`;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [light, setLight] = useState(false);

  // Load saved theme when the website opens
  useEffect(() => {
    const savedTheme = localStorage.getItem("goat-theme");
    const isLight = savedTheme === "light";

    setLight(isLight);
    document.documentElement.classList.toggle("light-theme", isLight);
  }, []);

  const toggleTheme = () => {
    const newLight = !light;

    setLight(newLight);
    document.documentElement.classList.toggle("light-theme", newLight);
    localStorage.setItem("goat-theme", newLight ? "light" : "dark");
  };

  const closeMenu = () => {
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="nav-container">

        {/* BRAND */}
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-goat">GOAT</span>
          <span>DEBATE</span>
          <span className="brand-dot">.</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="desktop-nav">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <details className="nav-dropdown">
            <summary>
              Players <ChevronDown size={15} />
            </summary>

            <div className="dropdown-panel">
              <NavLink to="/players/messi" onClick={(e) => {
                e.currentTarget.closest("details")?.removeAttribute("open");
              }}>
                Lionel Messi
              </NavLink>

              <NavLink to="/players/ronaldo" onClick={(e) => {
                e.currentTarget.closest("details")?.removeAttribute("open");
              }}>
                Cristiano Ronaldo
              </NavLink>
            </div>
          </details>

          <NavLink to="/comparison" className={linkClass}>
            Comparison
          </NavLink>

          <details className="nav-dropdown">
            <summary>
              Explore <ChevronDown size={15} />
            </summary>

            <div className="dropdown-panel">
              <NavLink to="/achievements">Achievements</NavLink>
              <NavLink to="/statistics">Statistics</NavLink>
              <NavLink to="/match-center">Match Center</NavLink>
              <NavLink to="/news">News</NavLink>
              <NavLink to="/videos">Videos & Highlights</NavLink>
            </div>
          </details>

          <details className="nav-dropdown">
            <summary>
              Fan Zone <ChevronDown size={15} />
            </summary>

            <div className="dropdown-panel">
              <NavLink to="/fan-zone">Fan Zone</NavLink>
              <NavLink to="/quiz">Quiz & Challenges</NavLink>
            </div>
          </details>

          <NavLink to="/about" className={linkClass}>
            About Us
          </NavLink>
        </nav>

        {/* ACTIONS */}
        <div className="nav-actions">
          <button
            className="icon-button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {light ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav className="mobile-nav">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/players/messi" onClick={closeMenu}>Lionel Messi</NavLink>
          <NavLink to="/players/ronaldo" onClick={closeMenu}>Cristiano Ronaldo</NavLink>
          <NavLink to="/comparison" onClick={closeMenu}>Comparison</NavLink>
          <NavLink to="/achievements" onClick={closeMenu}>Achievements</NavLink>
          <NavLink to="/statistics" onClick={closeMenu}>Statistics</NavLink>
          <NavLink to="/match-center" onClick={closeMenu}>Match Center</NavLink>
          <NavLink to="/news" onClick={closeMenu}>News</NavLink>
          <NavLink to="/fan-zone" onClick={closeMenu}>Fan Zone</NavLink>
          <NavLink to="/quiz" onClick={closeMenu}>Quiz & Challenges</NavLink>
          <NavLink to="/videos" onClick={closeMenu}>Videos & Highlights</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About Us</NavLink>
        </nav>
      )}
    </header>
  );
}
