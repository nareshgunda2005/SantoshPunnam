import { useEffect, useRef, useState } from "react";

function Skills() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: "Playwright (JS/TS)", category: "Automation", level: 95 },
    { name: "Framework Design", category: "Architecture", level: 90 },

    { name: "GitHub", category: "Version Control", level: 90 },
    { name: "Selenium", category: "Automation", level: 90 },
    { name: "REST APIs", category: "Backend", level: 88 },

    { name: "Postman", category: "API Testing", level: 90 },
    { name: "Cucumber BDD", category: "BDD", level: 90 },
    { name: "Azure DevOps", category: "CI/CD", level: 88 },

    { name: "Collections", category: "Java", level: 88 },
    { name: "Jira", category: "AGILE", level: 85 },
    { name: "Hibernate", category: "ORM", level: 82 },

    { name: "Maven", category: "Build Tool", level: 85 },
    { name: "JUnit", category: "Testing", level: 88 },
    { name: "Gen AI", category: "AI", level: 90 },

    { name: "Karate", category: "API Testing", level: 85 },
    { name: "Agile/Scrum", category: "Methodology", level: 92 },
    { name: "Appium", category: "MOBILE", level: 80 },

    { name: "Agentic AI", category: "AI", level: 85 },
    { name: "Jenkins", category: "CI/CD", level: 85 },
    { name: "QTP", category: "LEGACY", level: 78 },

    { name: "Rest Assured", category: "API Testing", level: 88 },
  ];

  return (
    <section
      id="skills"
      className="skills-section"
      ref={sectionRef}
    >
      <div className="section-container">
        <div className="skills-header">
          <span className="skills-tag">
            <span className="dot"></span>
            Core Skills
          </span>

          <h1 className="title">
            A Modern QA Automation Toolkit
          </h1>

          <p className="skills-subtitle">
            Automation frameworks, API testing, AI tools,
            CI/CD platforms and engineering practices used
            to deliver reliable software at scale.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              className={`skill-card ${
                animate ? "animate" : ""
              }`}
              key={index}
              style={{
                transitionDelay: `${index * 80}ms`,
              }}
            >
              <div className="skill-top">
                <div>
                  <h3>{skill.name}</h3>
                  <span>{skill.category}</span>
                </div>

                <div className="skill-percent">
                  {skill.level}%
                </div>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    "--progress-width": `${skill.level}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;