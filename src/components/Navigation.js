import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navigation.css';

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coreServicesOpen, setCoreServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const location = useLocation();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setCoreServicesOpen(false);
    setAboutOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="main-nav">
      <div className="nav-header">
        <div className="logo">
          <img src="/metavara-logo.png" alt="Metavara Logo" className="logo-image" />
          <span>METAVARA TECHNOLOGIES</span>
        </div>
      </div>
      <div className="nav-content">
        <button className="menu-toggle" onClick={toggleMobileMenu}>
          ☰
        </button>
        <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`} id="navMenu">
          <li className="nav-item">
            <Link className={`nav-link ${isActive('/')}`} to="/" onClick={closeMobileMenu}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <span
              className="nav-link"
              onClick={() => setAboutOpen(!aboutOpen)}
            >
              About
            </span>
            <div className={`dropdown-menu ${aboutOpen ? 'show' : ''}`}>
              <Link className={`dropdown-item ${isActive('/about')}`} to="/about" onClick={closeMobileMenu}>
                About Metavara
              </Link>
              <Link className={`dropdown-item ${isActive('/leadership')}`} to="/leadership" onClick={closeMobileMenu}>
                Leadership
              </Link>
            </div>
          </li>
          <li className="nav-item">
            <span
              className="nav-link"
              onClick={() => setCoreServicesOpen(!coreServicesOpen)}
            >
              Core Services
            </span>
            <div className={`dropdown-menu ${coreServicesOpen ? 'show' : ''}`}>
              <Link className={`dropdown-item ${isActive('/digital-transformation')}`} to="/digital-transformation" onClick={closeMobileMenu}>
                Digital Transformation
              </Link>
              <Link className={`dropdown-item ${isActive('/cyber-security')}`} to="/cyber-security" onClick={closeMobileMenu}>
                Cyber Security
              </Link>
              <Link className={`dropdown-item ${isActive('/it-consulting')}`} to="/it-consulting" onClick={closeMobileMenu}>
                IT Consulting
              </Link>
              <Link className={`dropdown-item ${isActive('/it-solutions')}`} to="/it-solutions" onClick={closeMobileMenu}>
                IT Solutions Provider
              </Link>
              <Link className={`dropdown-item ${isActive('/ai-solutions')}`} to="/ai-solutions" onClick={closeMobileMenu}>
                AI-Based Solutions
              </Link>
            </div>
          </li>
          <li className="nav-item">
            <Link className={`nav-link ${isActive('/our-work')}`} to="/our-work" onClick={closeMobileMenu}>
              Our Work
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`nav-link ${isActive('/industries')}`} to="/industries" onClick={closeMobileMenu}>
              Industries
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`nav-link ${isActive('/our-services')}`} to="/our-services" onClick={closeMobileMenu}>
              Our Services
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`nav-link ${isActive('/our-people')}`} to="/our-people" onClick={closeMobileMenu}>
              Our People
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`nav-link ${isActive('/our-clients')}`} to="/our-clients" onClick={closeMobileMenu}>
              Our Clients
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`nav-link ${isActive('/careers')}`} to="/careers" onClick={closeMobileMenu}>
              Careers
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`nav-link ${isActive('/contact')}`} to="/contact" onClick={closeMobileMenu}>
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;

