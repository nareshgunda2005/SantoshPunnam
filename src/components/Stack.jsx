function Stack() {
  const stackData = [
    {
      icon: "💻",
      title: "Languages",
      tools: ["JavaScript", "TypeScript", "Java", "Python", "Groovy", "VB Script"],
    },
    {
      icon: "🤖",
      title: "Automation",
      tools: ["Playwright", "Selenium", "Appium", "Cucumber", "QTP"],
    },
    {
      icon: "🔌",
      title: "API Testing",
      tools: ["Karate", "Rest Assured", "Playwright API"],
    },
    {
      icon: "⚙️",
      title: "CI/CD & DevOps",
      tools: ["Azure DevOps", "Jenkins", "Maven", "Gradle"],
    },
    {
      icon: "🌿",
      title: "Version Control",
      tools: ["Git", "BitBucket"],
    },
    {
      icon: "📋",
      title: "Management",
      tools: ["Jira", "TFS", "Agile/Scrum"],
    },
  ];

  return (
    <section id="stack" className="stack-section">
      <div className="section-container">
        <div className="skills-header">
          <span className="skills-tag">
            <span className="dot"></span>
            Technical Stack
          </span>

          <h1 className="title">
            The toolchain I ship with
          </h1>

          <p className="skills-subtitle">
            Curated across languages, automation, APIs,
            CI/CD, version control and delivery management.
          </p>
        </div>

        <div className="stack-grid">
          {stackData.map((item, index) => (
            <div className="stack-card" key={index}>
              <div className="stack-header">
                <div className="stack-icon">
                  {item.icon}
                </div>

                <div>
                  <h3>{item.title}</h3>

                  <span>
                    {item.tools.length} TOOLS
                  </span>
                </div>
              </div>

              <div className="tool-tags">
                {item.tools.map((tool, i) => (
                  <span
                    className="tool-chip"
                    key={i}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stack;