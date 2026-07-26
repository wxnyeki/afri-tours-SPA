import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/destinations', label: 'Destinations' },
  { to: '/tours', label: 'Tours' },
  { to: '/safaris', label: 'Safaris' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleLogout() {
    logout();
    setMenuOpen(false);
    showToast("You've been signed out.", 'fa-check-circle');
    navigate('/');
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <NavLink to="/" className="logo">
          <span className="logo-icon">🌍</span>
          <div>
            <span className="logo-name">AFRI-TOURS</span>
            <span className="logo-tagline">EXPERIENCE AFRICA</span>
          </div>
        </NavLink>
        <ul className={`nav-links ${open ? 'open' : ''}`} id="navLinks">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            </li>
          ))}
          <li className="nav-auth-mobile">
            {isAuthenticated ? (
              <button className="link-btn" onClick={handleLogout}>Sign Out</button>
            ) : (
              <NavLink to="/login" onClick={() => setOpen(false)}>Login</NavLink>
            )}
          </li>
        </ul>

        <div className="nav-right">
          {isAuthenticated ? (
            <div className="account-menu">
              <button className="account-btn" onClick={() => setMenuOpen((v) => !v)}>
                <i className="fas fa-user-circle"></i>
                <span>{user.name?.split(' ')[0] || 'Account'}</span>
              </button>
              {menuOpen && (
                <div className="account-dropdown" onMouseLeave={() => setMenuOpen(false)}>
                  <p className="account-email">{user.email}</p>
                  <button onClick={handleLogout}><i className="fas fa-sign-out-alt"></i> Sign Out</button>
                </div>
              )}
            </div>
          ) : (
            <NavLink to="/login" className="btn-login">Login</NavLink>
          )}
          <NavLink to="/booking" className="btn-book">BOOK NOW</NavLink>
        </div>

        <button className="hamburger" id="hamburger" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}
