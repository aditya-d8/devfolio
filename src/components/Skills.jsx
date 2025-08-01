import React, { useEffect } from "react";
import "../styles/Skills.css";
import AOS from "aos";
import "aos/dist/aos.css";

const skillSections = {
  "Programming Languages": ["Java", "Java 8"],
  "Tools": ["Maven", "Burp Suite", "Postman", "Git"],
  "Testing & Methodologies": ["JUnit", "Integration Testing", "Debugging", "Waterfall"],
  "Frameworks": ["Spring Boot", "Spring MVC", "Spring Security", "Hibernate/JPA", "ASP .NET"],
  "Database Management": ["MySQL", "SQL Server"],
  "UI Technologies": ["CSS3", "HTML5", "Bootstrap"],
  "Other Skills": ["REST API", "Cryptography", "Secure Data", "Diagrams", "Documentation"]
};

function Skills() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title" data-aos="fade-up">Skills & Tech Stack</h2>
      <div className="grid-wrapper">
        {Object.entries(skillSections).map(([category, items], idx) => (
          <div className="category-block" key={idx} data-aos="fade-up">
            <h3>{category}</h3>
            <div className="skill-grid">
              {items.map((skill, i) => (
                <div className="skill-card" key={i}>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
