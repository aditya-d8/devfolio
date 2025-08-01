import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/WorkExperience.css";

function Experience() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section id="experience" className="experience-section">
      <h2 data-aos="fade-up">Work Experience</h2>

      <div className="experience-card" data-aos="fade-up">
        <h3>C-DAC (Govt. R&D Organization), Pune</h3>
        <p className="position">Project Associate Software Developer | Mar 2023 – Present</p>
        <ul>
          <li>🚀 Developed and deployed a robust eSign application for government and private sector clients.</li>
          <li>🧠 Full-stack implementation using Java, Spring Boot, RESTful APIs, and JSON/XML integration.</li>
          <li>🔐 Integrated RSA and AES encryption for secure data transmission.</li>
          <li>🗂️ Collaborated through SDLC stages from requirement gathering to production deployment.</li>
          <li>🧪 Debugged and optimized system for performance and stability.</li>
        </ul>
      </div>
    </section>
  );
}

export default Experience;
