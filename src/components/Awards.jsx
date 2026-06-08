function Awards() {
  const awards = [
    {
      icon: "🏆",
      title: "Silver Award",
      description:
        "Recognized for quality engineering excellence."
    },
    {
      icon: "🏅",
      title: "Dell Champion Award",
      description:
        "Awarded for impact and innovation at Dell EMC."
    },
    {
      icon: "🎓",
      title: "B.E. (Computers)",
      description:
        "Bachelor of Engineering — Computers."
    },
    {
      icon: "💼",
      title: "Retail Domain",
      description:
        "Tesco and enterprise retail platforms."
    },
    {
      icon: "✈️",
      title: "Travel & Hospitality",
      description:
        "Port Authority and travel ecosystem programs."
    }
  ];

  return (
    <section id="awards" className="awards-section">
      <div className="section-container">

        <div className="skills-header">
          <span className="skills-tag">
            <span className="dot"></span>
            Recognition
          </span>

          <h1 className="title">
            Awards, Education & Achievements
          </h1>

          <p className="skills-subtitle">
            Academic excellence, coding achievements and
            technical expertise gained throughout my journey.
          </p>
        </div>

        <div className="awards-grid">
          {awards.map((award, index) => (
            <div className="award-card" key={index}>
              <div className="award-icon">
                {award.icon}
              </div>

              <h3>{award.title}</h3>

              <p>{award.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Awards;