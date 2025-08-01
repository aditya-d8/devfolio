import React from "react";
import { Link } from "react-router-dom";
import "../styles/Journey.css";

const Journey = () => {
  const highlights = [
    {
      title: "eSign Application Development (v2.1 & v3.3)",
      desc: `Built eSign workflow apps for secure PDF signing using Java (Spring Boot), ASP.NET, .NET Core 3.1, PHP, Android, and TypeScript. Upgraded to eSign 3.3 in 2025.`,
    },
    {
      title: "DUSIB Project – Delhi Urban Shelter",
      desc: `Led eSign integration for DUSIB. Added masked Aadhaar support, secure data modules, and created complete technical architecture and flow diagrams.`,
    },
    {
      title: "Aadhaar Envelope & Secure Data Handling",
      desc: `Developed Aadhaar Envelope Signature apps in Java and .NET. Implemented login security, Aadhaar masking, SHA256 hashing, and encrypted XML communication.`,
    },
    {
      title: "WhatsApp API for Government",
      desc: `Designed and released a secure WhatsApp messaging API with template support for Aadhaar alerts and public sector workflows. Adopted by multiple government agencies.`,
    },
    {
      title: "Integration Support for 275+ Organizations",
      desc: `Provided full-cycle integration and support for NCL, NSDL, PMC, PM-Kisan, and 270+ others. Managed onboarding, testing, deployment, and technical support.`,
    },
    {
      title: "Certificate Authority (CA) Officer Role",
      desc: `Handled digital certificate issuance, Aadhaar eSign validations, PKI key management, and internal CA support as a trusted officer.`,
    },
  ];

  return (
    <section id="journey" className="journey-section">
      <div className="journey-wrapper">
        <div className="journey-header">
          <h2 className="journey-title">Career Journey</h2>
          <p className="journey-subtitle">
            A summary of my technical contributions and professional roles at CDAC and beyond.
          </p>
        </div>

        <div className="journey-timeline">
          {highlights.map((item, index) => (
            <div key={index} className="journey-item" data-aos="fade-up">
              <div className="journey-dot" />
              <div className="journey-content">
                <h3>✅ {item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="back-home-container">
          <Link to="/" className="back-home-btn">
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Journey;
