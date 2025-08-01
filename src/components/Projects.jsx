import React from "react";
import "../styles/Projects.css";

const projects = [
  {
    title: "e-Hastakshar – CDAC eSign",
    desc: "Developed a scalable eSign ASP in Java using Spring Boot, integrating Aadhaar-based authentication (OTP/Biometric) and secure XML-based signing requests. Implemented RSA/AES encryption, PKI (X.509 certificates), session management, and STQC-compliant secure document handling. Used Java-based XML parsing, certificate validation, Base64 encoding, keystore management, and RESTful services to ensure seamless digital signature workflows. Enabled compatibility with CDAC eSign APIs (2.1 & 3.x) for government and private clients.",
    link: "#",
  },
  {
    title: "Aadhaar Authentication – DUSIB",
    desc: "Designed and developed an ASP.NET MVC web application integrating Aadhaar biometric authentication using STQC-certified devices. Implemented RSA and AES encryption to secure Aadhaar numbers during transmission. Applied XML encryption and decryption using .NET cryptographic libraries and X.509 public/private key certificates. Hardened the application against vulnerabilities through Burp Suite testing, input sanitization, and secure session handling. Documented workflows, SDLC processes, audit trails, and architecture for compliance and certification",
    link: "#",
  },
    {
    title: "eSign Android Integration",
    desc: "Built an Android application using WebView to dynamically submit Aadhaar XML data to CDAC eSign Level-1 staging endpoint. Configured custom POST headers and hidden form parameters for secure XML transmission. Ensured compatibility with Aadhaar XML format (ver 2.1) and handled response redirection for seamless UX. Focused on secure client-side implementation for mobile-based eSign workflows.",
    link: "https://github.com/aditya/esign-android-integration",
  },
  {
    title: "Node.js XML Capture Server",
    desc: "Developed a lightweight Node.js and Express-based server to receive and process XML/JSON POST requests. Implemented endpoints to capture and persist incoming eSign or Aadhaar-related payloads. Enabled real-time response viewing and logging using in-memory storage and file system writes. Designed for local debugging, webhook simulation, and backend testing of XML integrations for digital signature services",
    link: "#",
  },

  {
    title: "WhatsApp Notification Sender",
    desc: "Developed a Spring Boot microservice to send real-time WhatsApp notifications using third-party messaging APIs (e.g., Twilio/WhatsApp Business API). Built RESTful endpoints for sending and scheduling alerts. Implemented secure API key handling, JSON payload processing, and retry logic for message delivery. Integrated logging, exception handling, and status tracking to ensure reliable communication for alert-based systems.",
    link: "https://github.com/aditya/whatsapp-notifier",
  },
  {
    title: "Login & Registration Module",
    desc: "Java-based user authentication system with Spring Boot and JSP, featuring secure registration, login, and admin-controlled role management. Implemented password encryption using hashing algorithms (e.g., BCrypt), integrated email-based password reset, and enforced session management with Spring Security. Applied XSS protection, input validation, and tested vulnerabilities using Burp Suite. Built an admin panel for managing user roles and authentication policies.",
    link: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
