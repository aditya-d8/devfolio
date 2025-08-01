import React from "react";
import "../styles/Education.css"; // Make sure this file exists

function Education() {
  return (
    <section id="education" className="section education-section">
      <h2 className="edu-title">Education</h2>
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-dot" />
          <div className="timeline-content" data-aos="fade-right">
            <h3>MCA – Gold Medalist</h3>
            <span className="edu-year">2020-2022 – SRTMUN University </span>
          </div>
        </div>
        <div className="timeline-item">
          <div className="timeline-dot" />
          <div className="timeline-content" data-aos="fade-right">
            <h3>BSc Computer Science</h3>
            <span className="edu-year">2017-2020 – NMS College</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
