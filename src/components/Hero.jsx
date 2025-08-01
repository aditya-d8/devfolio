import React from "react";
import "./Hero.css"; // Custom CSS file

const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-card">
        <h1 className="hero-title">Hi, I’m Aditya</h1>
        <p className="hero-subtitle">
          A passionate software developer with experience in Aadhaar eSign integration,
          secure systems, and full-stack development.
        </p>
        <a href="#contact" className="hero-button">
          Contact Me
        </a>
      </div>
    </div>
  );
};

export default Hero;
