import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-brand">Nick Alexander Studio</p>
        <nav className="footer-nav">
          <a href="/#work">Work</a>
          <a href="/#about">About</a>
          <Link to="/exhibitions">Exhibitions</Link>
          <a href="/#contact">Contact</a>
        </nav>
        <p className="footer-copy">© {new Date().getFullYear()} Nick Alexander. All rights reserved.</p>
      </div>
    </footer>
  );
}
