function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        {/* HEADER */}
        <div className="about-header">
          <span className="about-tag glass">
            <span className="about-tag-dot" />
            ✨ Professional Summary
          </span>

          <h3 className="title">
            About Me
          </h3>

          <h2 className="about-subtitle">
            <b className="text-gradient">Engineering Quality at Enterprise Scale</b>
          </h2>
        </div>

        {/* CONTENT CARD WRAPPER */}
        <div className="about-card">

          {/* LEFT PANEL: Glassmorphic deep-dive text summary */}
          <div className="about-left glass glass-shimmer">
            <p className="about-text">
              I architect scalable automation frameworks in{" "}
              <strong>Playwright (JS/TS), Selenium, and Appium</strong>,
              design API automation using <strong>Karate & Rest Assured</strong>,
              and integrate Generative & Agentic AI into the
              testing lifecycle — from test-case generation
              and mock data creation
              and custom AI agents.
            </p>

            <p className="about-text">
              I have an experience across Retail and Travel &
              Hospitality programs, delivering measurable
              outcomes including automation coverage growth
              from <strong>40% to 85%</strong>, regression cycle reduction
              by <strong>60%</strong>, and AI-accelerated delivery of <strong>30%</strong>.
            </p>

            <p className="about-text">
              My focus is building scalable QA ecosystems,
              mentoring engineers, and driving quality
              transformation through automation, innovation,
              and modern AI-powered testing practices.
            </p>
          </div>

          {/* RIGHT GRID: Floating interactive stats */}
          <div className="about-stats">

            <div className="about-stat-box glass card-hover">
              <h3 className="about-stat-box-icon">⚡</h3>
              <h4>Playwright JS/TS</h4>
              <p>
                End-to-end automation at scale with modern
                Playwright frameworks.
              </p>
            </div>

            <div className="about-stat-box glass card-hover">
              <h3 className="about-stat-box-icon">🏗️</h3>
              <h4>Framework Architecture</h4>
              <p>
                Scalable, modular, BDD-driven automation
                architecture.
              </p>
            </div>

            <div className="about-stat-box glass card-hover">
              <h3 className="about-stat-box-icon">🤖</h3>
              <h4>AI-Assisted Testing</h4>
              <p>
                Generative AI, Agentic AI and self-healing
                automation solutions.
              </p>
            </div>

            <div className="about-stat-box glass card-hover">
              <h3 className="about-stat-box-icon">👥</h3>
              <h4>Team Leadership</h4>
              <p>
                Leading and mentoring high-performing QA
                teams across geographies.
              </p>
            </div>

            <div className="about-stat-box glass card-hover">
              <h3 className="about-stat-box-icon">🛒</h3>
              <h4>Retail Domain</h4>
              <p>
                Enterprise retail platforms and large-scale
                commerce ecosystems.
              </p>
            </div>

            <div className="about-stat-box glass card-hover">
              <h3 className="about-stat-box-icon">✈️</h3>
              <h4>Travel & Hospitality</h4>
              <p>
                Port authority, airline and travel
                ecosystem programs.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;