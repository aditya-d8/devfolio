// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-scroll";
import { FaMoon, FaSun, FaDownload } from "react-icons/fa";
import "./Navbar.css";

function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className="navbar">
      <div className="logo">Aditya</div>
      <ul className="nav-links">
        {["home", "projects", "education", "skills", "contact"].map((item) => (
          <li key={item}>
            <Link to={item} smooth={true} duration={500} offset={-60}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
          </li>
        ))}
      </ul>
      <div className="nav-actions">
        <a
          href="/assets/resume.pdf"
          download="Aditya_Resume.pdf"
          className="resume-btn"
        >
          <FaDownload /> Resume
        </a>
        <button onClick={toggleDarkMode} className="dark-toggle">
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
