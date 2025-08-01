// src/components/Header.jsx
import React, { useState } from "react";
import { Link } from "react-scroll";
import "../styles/Components.css";
import "../styles/Header.css";

function Header({ toggleTheme }) {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="main-header">
      <div className="logo animate-name">Aditya Dharmadhikari.</div>

      <div className={`nav-links ${isMobileMenuOpen ? "open" : ""}`}>
        <Link to="about" smooth={true} duration={500} onClick={closeMobileMenu}>About</Link>
        <Link to="projects" smooth={true} duration={500} onClick={closeMobileMenu}>Projects</Link>
        <Link to="skills" smooth={true} duration={500} onClick={closeMobileMenu}>Skills</Link>
        <Link to="education" smooth={true} duration={500} onClick={closeMobileMenu}>Education</Link>
        <Link to="contact" smooth={true} duration={500} onClick={closeMobileMenu}>Contact</Link>
      </div>

      <div className="header-actions">
        <button onClick={toggleTheme} className="theme-toggle">🌓</button>
        <a href="/Aditya_Dharmadhikari_Resume.pdf" download className="resume-btn">Resume</a>
      </div>

      <div className="mobile-menu-icon" onClick={toggleMobileMenu}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>
    </header>
  );
}

export default Header;
