import React from "react";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-router-dom"; // ✅ Import Link


function About() {
  return (
    <section id="about" className="section">
      <h2>Hello, I'm</h2>
      <TypeAnimation
        sequence={["Aditya Dharmadhikari", 1000, "Software Developer", 1000]}
        wrapper="h1"
        cursor={true}
        repeat={Infinity}
      />
      <p>Passionate about building secure digital systems and eSign solutions.</p>

      {/* ✅ Add this link to Career Journey */}
      <Link
        to="/career"
        className="mt-4 inline-block px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        View Career Journey
      </Link>
    </section>
  );
}

export default About;
