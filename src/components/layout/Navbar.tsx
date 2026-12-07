import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import './Navbar.css';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Experiences', path: '/experiences' },
  { name: 'Occasions', path: '/occasions' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Our Story', path: '/about' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>

        <div className="navbar-container">

          {/* Logo */}
          <Link to="/" className="navbar-logo" onClick={closeMenu}>
            <span className="logo-main">Harmony Moments</span>
            <span className="logo-sub">CELEBRATE BEAUTIFULLY</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Contact Button */}
          <div className="navbar-right">
            <Link to="/contact" className="nav-contact">
              Let's Connect
              <span>↗</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </header>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${menuOpen ? 'mobile-nav-open' : ''}`}>

        <div className="mobile-nav-links">

          {navLinks.map((link, index) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={closeMenu}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? 'active' : ''}`
              }
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <span>0{index + 1}</span>
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="mobile-contact-btn"
            onClick={closeMenu}
          >
            Plan Your Celebration ↗
          </Link>

          <div className="mobile-socials">
            <span>FOLLOW OUR JOURNEY</span>

            <a href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram size={19} />
            </a>
          </div>

        </div>

      </div>
    </>
  );
}