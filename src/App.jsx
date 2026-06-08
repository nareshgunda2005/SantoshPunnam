import { useEffect } from "react";
import "./App.css";

import Home from "./components/Home";
import About from "./components/About";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import AITesting from "./components/AITesting";
import Experience from "./components/Experience";
import Stack from "./components/Stack";
import Awards from "./components/Awards";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
function App() {
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.remove("active");

              if (
                link.getAttribute("href") ===
                `#${entry.target.id}`
              ) {
                link.classList.add("active");
              }
            });
          }
        });
      },
      {
        threshold: 0.4,
      }
    );

    sections.forEach((section) =>
      observer.observe(section)
    );

    const progressBar =
      document.getElementById("progress-bar");

    const handleScroll = () => {
      const scrollTop =
        document.documentElement.scrollTop;

      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress =
        (scrollTop / height) * 100;

      if (progressBar) {
        progressBar.style.width = `${progress}%`;
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  return (
    <div className="app">
      {/* SCROLL PROGRESS BAR */}
      <div id="progress-bar"></div>

      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-container">
          <div className="logo-container">
            <div className="logo-box">SP</div>

            <h2 className="logo">
              Santosh.
            </h2>
          </div>

          <ul className="nav-links">
            <li>
              <a href="#home" className="nav-link">
                Home
              </a>
            </li>

            <li>
              <a href="#about" className="nav-link">
                About
              </a>
            </li>

            <li>
              <a href="#journey" className="nav-link">
                Journey
              </a>
            </li>

            <li>
              <a href="#skills" className="nav-link">
                Skills
              </a>
            </li>

            <li>
              <a href="#aitesting" className="nav-link">
                AI & Testing
              </a>
            </li>

            <li>
              <a href="#experience" className="nav-link">
                Experience
              </a>
            </li>

            <li>
              <a href="#stack" className="nav-link">
                Stack
              </a>
            </li>

            <li>
              <a href="#awards" className="nav-link">
                Awards
              </a>
            </li>

            <li>
              <a href="#contact" className="nav-link">
                Contact
              </a>
            </li>
          </ul>

          <a href="#contact" className="talk-btn">
            Let's Talk
          </a>
        </div>
      </header>

      <Home />
      <About />
      <Journey />
      <Skills />
      <AITesting />
      <Experience />
      <Stack />
      <Awards />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;