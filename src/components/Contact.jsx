import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" style={styles.section}>
      <h2 style={styles.heading}>Contact</h2>
      <div style={styles.container}>
        <ContactLink
          href="mailto:adharmadhikari08@gmail.com"
          icon={<FaEnvelope />}
          text="adharmadhikari08@gmail.com"
        />
        <ContactLink
          href="https://github.com/aditya-d8"
          icon={<FaGithub />}
          text="github.com/aditya-d8"
        />
        <ContactLink
          href="https://www.linkedin.com/in/aditya-dharmadhikari-854694217"
          icon={<FaLinkedin />}
          text="linkedin.com/in/adityad"
        />
      </div>
    </section>
  );
}

function ContactLink({ href, icon, text }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={styles.card}
      className="contact-item"
    >
      <span style={styles.icon}>{icon}</span>
      <span>{text}</span>
    </a>
  );
}

const styles = {
  section: {
    padding: "3rem 1rem",
    textAlign: "center",
    background: "var(--bg)",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "2rem",
    fontWeight: "700",
    color: "var(--text)",
  },
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    maxWidth: "500px",
    margin: "0 auto",
  },
  card: {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    borderRadius: "12px",
    padding: "1rem 1.5rem",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "var(--text)",
    textDecoration: "none",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.3s ease, background 0.3s",
  },
  icon: {
    fontSize: "1.2rem",
  },
};

// CSS (Add to your global styles or Components.css)
const styleTag = document.createElement("style");
styleTag.innerHTML = `
  .contact-item:hover {
    transform: translateY(-4px) scale(1.02);
    background: rgba(255, 255, 255, 0.2);
  }

  @media (max-width: 600px) {
    .contact-item {
      font-size: 0.9rem;
    }
  }
`;
document.head.appendChild(styleTag);

export default Contact;
