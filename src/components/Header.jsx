import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/#home', label: 'Home' },
  { to: '/#about', label: 'About' },
  { to: '/#games', label: 'Games' },
  { to: '/devlog', label: 'Devlog' },
  { to: '/#team', label: 'Team' },
  { to: '/#contact', label: 'Contact' },
];

export default function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Arriving anywhere new closes the mobile menu.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.key]);

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark fixed-top"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false);
      }}
    >
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-text">RAYLEIGH</span>
          <span className="brand-subtitle">STUDIOS</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={label} className="nav-item">
                {/* The scroll to each section is handled in ScrollToTop. */}
                <Link className="nav-link" to={to} onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
