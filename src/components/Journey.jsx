import React from "react";


function Journey() {
  const images = [
    "https://i.postimg.cc/x8yBKXbh/IMG-1989.jpg",
          "https://i.postimg.cc/hvr3XNkf/IMG-1988.jpg",
            "https://i.postimg.cc/3wvSXksC/IMG-1990.jpg",
          "https://i.postimg.cc/Ss56N4NN/IMG-1991.jpg"
  ];

  const marqueeImages = [...images, ...images, ...images];

  return (
    <section id="journey" className="about-section py-20">
      <div className="about-container mb-12">
        <div className="about-header">
          <span className="about-tag glass">
            <span className="about-tag-dot" />
            ✨ Showcase
          </span>

          <h1 className="title">Professional Journey</h1>

          <p className="about-subtitle">
            Leadership moments, team milestones, and on-stage highlights
            from across the QA engineering journey.
          </p>
        </div>
      </div>

      <div className="marquee-container">
        <div className="marquee-track">
          {marqueeImages.map((src, index) => (
            <figure key={index} className="marquee-card">
              <img
                src={src}
                alt={`Journey ${index + 1}`}
                draggable={false}
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;