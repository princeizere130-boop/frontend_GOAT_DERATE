
import { Link } from "react-router-dom";
import { Globe, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-goat">GOAT</span> DEBATE
          </Link>
          <p className="footer-description">
            The Greatest Debate in Football History.
            Compare legends, explore statistics and discover football greatness.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <Link to="/comparison">Comparison</Link>
          <Link to="/achievements">Achievements</Link>
          <Link to="/statistics">Statistics</Link>
          <Link to="/match-center">Match Center</Link>
        </div>

        <div>
          <h3>Community</h3>
          <Link to="/fan-zone">Fan Zone</Link>
          <Link to="/quiz">Quiz & Challenges</Link>
          <Link to="/news">Football News</Link>
          <Link to="/videos">Videos & Highlights</Link>
        </div>

        <div>
          <h3>Get in touch</h3>
          <a href="mailto:contact@goatdebate.com">
            <Mail size={15} /> Contact Us
          </a>
          <a href="/about">
            <Globe size={15} /> About GOAT DEBATE
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} GOAT DEBATE. All rights reserved.</span>
        <span>Compare. Debate. Discover.</span>
      </div>
    </footer>
  );
}
