import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-main container">

        {/* Brand */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo">
            Harmony Moments
          </Link>

          <p>
            Creating beautiful settings for life's
            most meaningful moments.
          </p>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="footer-instagram"
          >
            <FaInstagram size={18} />
            Follow our journey
            <ArrowUpRight size={15} />
          </a>

        </div>

        {/* Navigation */}
        <div className="footer-column">

          <h4>EXPLORE</h4>

          <Link to="/">Home</Link>
          <Link to="/experiences">Experiences</Link>
          <Link to="/occasions">Occasions</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/about">Our Story</Link>

        </div>

        {/* Information */}
        <div className="footer-column">

          <h4>GET IN TOUCH</h4>

          <Link to="/contact">Contact Us</Link>
          <Link to="/contact">Make An Enquiry</Link>

          <p>Sydney, Australia</p>

        </div>

        {/* CTA */}
        <div className="footer-cta">

          <span>HAVE SOMETHING TO CELEBRATE?</span>

          <h3>
            Let's make it
            <br />
            unforgettable.
          </h3>

          <Link to="/contact" className="footer-cta-btn">
            Start Planning <ArrowUpRight size={17} />
          </Link>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom container">

        <p>© {currentYear} Harmony Moments. All rights reserved.</p>

        <p>Made with love, for beautiful moments.</p>

        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          BACK TO TOP <ArrowUp size={14} />
        </button>

      </div>

    </footer>
  );
}