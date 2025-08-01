import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WorkExperience from "./components/WorkExperience";
import CareerJourney from "./components/CareerJourney"; // ✅ Import

import AOS from "aos";
import "aos/dist/aos.css";
import "./styles/App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800 });
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  // Common layout for all pages
  const PageLayout = ({ children }) => (
    <>
      <Header toggleTheme={() => setDarkMode(!darkMode)} />
      {children}
      <Footer />
    </>
  );

  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <PageLayout>
              <About />
              <WorkExperience />
              <Skills />
              <Education />
              <Projects />
              <Contact />
            </PageLayout>
          }
        />

        {/* ✅ Career Journey Page with Header/Footer */}
        <Route
          path="/career"
          element={
            <PageLayout>
              <CareerJourney />
            </PageLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
