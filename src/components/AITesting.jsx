function AITesting() {
  const aiFeatures = [
    {
      logo: "🤖",
      title: "Generative AI Test Cases",
      description:
        "Auto-generate functional and edge-case scenarios from requirements.",
    },
    {
      logo: "⚛",
      title: "Scenario Coverage Expansion",
      description:
        "Intelligent expansion of regression coverage across journeys.",
    },
    {
      logo: "⚙️",
      title: "API Mock Data Generation",
      description:
        "Synthesize realistic payloads and mocks for resilient API tests.",
    },
    {
      logo: "🚀",
      title: "Agentic AI Workflows",
      description:
        "Multi-step QA agents that plan, execute and verify.",
    },
    {
      logo: "🔄",
      title: "Self-Healing Automation",
      description:
        "Fallback locator strategies.",
    },
    {
      logo: "🎯",
      title: "Custom AI Agents",
      description:
        "Domain-trained agents for triage, analysis and reporting.",
    },
    {
      logo: "🔗",
      title: "MCP Server Integrations",
      description:
        "Wire tools and context into agentic test runners.",
    },
    {
      logo: "</>",
      title: "GitHub Copilot Productivity",
      description:
        "Pair-programming for tests, fixtures and CI pipelines.",
    },
    {
      logo: "✨",
      title: "Slingshot AI Platform",
      description:
        "Enterprise AI platform usage for QA acceleration.",
    },
  ];

  return (
    <section id="aitesting" className="ai-section">
      <div className="section-container">
        <div className="skills-header">
          <span className="skills-tag">
            <span className="dot"></span>
            AI & Testing
          </span>

          <h1 className="title">
            AI-Augmented Software Testing
          </h1>

          <p className="skills-subtitle">
            Applying AI tools and intelligent workflows to improve
            software testing and productivity.
          </p>
        </div>

        <div className="ai-grid">
          {aiFeatures.map((item, index) => (
            <div className="ai-card" key={index}>
              <div className="ai-icon">
                {item.logo}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AITesting;