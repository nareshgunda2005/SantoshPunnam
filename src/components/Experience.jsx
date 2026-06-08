import { useEffect, useRef } from "react";

function Experience() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const timeline = timelineRef.current;

      if (!timeline) return;

      const rect = timeline.getBoundingClientRect();
      const totalHeight = timeline.offsetHeight;

      const visibleHeight =
        window.innerHeight - rect.top;

      const progress = Math.min(
        Math.max(visibleHeight / totalHeight, 0),
        1
      );

      const progressLine =
        timeline.querySelector(".timeline-progress");

      if (progressLine) {
        progressLine.style.height =
          `${progress * totalHeight}px`;
      }
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  useEffect(() => {
    const cards =
      document.querySelectorAll(".timeline-item");

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
            }
          });
        },
        { threshold: 0.2 }
      );

    cards.forEach((card) =>
      observer.observe(card)
    );

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      period: "2022 - Present",
      title: "Senior Associate QA L2",
      company: "Publicis Sapient",
      points: [
        "Port Authority project — driving end-to-end automation strategy.",
        "Managing a team of 3 engineers across delivery streams.",
        "Increased automation coverage from 40% to 85%.",
        "Reduced regression cycle by 60% through framework optimization.",
        "AI tools accelerated delivery by 30%."
      ]
    },
    {
      period: "2021 - 2022",
      title: "QA Automation Engineer",
      company: "UNIFY Technologies",
      points: [
        "Built Selenium + Cucumber BDD frameworks from scratch.",
        "Reduced manual effort by 70% through reusable components.",
        "API testing using Rest Assured across microservices."
      ]
    },
    {
      period: "2020 - 2021",
      title: "Senior Associate QA L1",
      company: "Publicis Sapient",
      points: [
        "Tesco — Retail domain enterprise platform.",
        "Involved in migrating to BDD frameworks and API automation.",
        "Reduced regression by 50%.",

      ]
    },
    {
      period: "2017 - 2020",
      title: "Software Engineer 2-IT",
      company: "Dell EMC",
      points: [
        "Selenium migration for legacy QTP suites.",
        "Implemented Jenkins CI/CD pipelines for QA."
      ]
    },
    {
      period: "2016 - 2017",
      title: "Software Test Engineer",
      company: "Synchronoss Technologies",
      points: [
        "Mobile automation using Appium.",
        "Authored reusable framework functions.",
        "Reduced regression time by 50%."
      ]
    },
    {
      period: "2015 - 2016",
      title: "Software Test Engineer",
      company: "EMC2(Client Magna Infotech)",
      points: [
        "QTP automation across enterprise suites.",
        "Conducted internal automation training."
      ]
    }
  ];

  return (
    <section
      id="experience"
      className="experience-section"
    >
      <div className="section-container">

        <div className="skills-header">
          <span className="skills-tag">
            <span className="dot"></span>
            Experience
          </span>

          <h1 className="title">
            Professional Journey
          </h1>

          <p className="skills-subtitle">
            Experience across QA Automation,
            AI-powered testing and enterprise
            quality engineering.
          </p>
        </div>

        <div
          className="timeline"
          ref={timelineRef}
        >
          <div className="timeline-progress"></div>

          {experiences.map((item, index) => (
            <div
              key={index}
              className={`timeline-item ${
                index % 2 === 0
                  ? "left"
                  : "right"
              }`}
            >
              <div className="timeline-dot"></div>

              <div className="experience-card">

                <span className="period">
                  {item.period}
                </span>

                <h3>{item.title}</h3>

                <h4>{item.company}</h4>

                <ul>
                  {item.points.map(
                    (point, i) => (
                      <li key={i}>
                        {point}
                      </li>
                    )
                  )}
                </ul>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;