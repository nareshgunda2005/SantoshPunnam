import { useEffect, useState } from "react";

function Home() {
  const roles = [
    "QA Leadership",
    "API Automation",
    "Framework Architecture",
    "Playwright Automation",
    "AI-Assisted Testing",
  ];

  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const [years, setYears] = useState(0);
  const [coverage, setCoverage] = useState(0);
  const [speed, setSpeed] = useState(0);

  /* Typing Animation */
  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));

        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));

        if (text === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 90);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  /* Counter Animation */
  useEffect(() => {
    const yearsInterval = setInterval(() => {
      setYears((prev) => (prev < 11 ? prev + 1 : 11));
    }, 120);

    const coverageInterval = setInterval(() => {
      setCoverage((prev) => (prev < 85 ? prev + 1 : 85));
    }, 25);

    const speedInterval = setInterval(() => {
      setSpeed((prev) => (prev < 60 ? prev + 1 : 60));
    }, 35);

    return () => {
      clearInterval(yearsInterval);
      clearInterval(coverageInterval);
      clearInterval(speedInterval);
    };
  }, []);

  return (
    <section id="home" className="home-section bg-hero-glow">
      <div className="absolute inset-0 w-full h-full grid-pattern opacity-40 pointer-events-none z-0" />

      <div className="home-container relative z-10">

        {/* LEFT */}
        <div className="home-left">

          <div className="availability glass">
            <span className="availability-dot" />
           ✨ Available for new opportunities.
          </div>

          <h1 className="home-title" align="left">
            Hi, I’m Punnam Santosh 
            <br></br>
            <h1 align="left">Kumar</h1>
          </h1>

          <h2 className="home-role">
            <span className="role-static">
              Senior QA Automation Lead —
            </span>

            <span className="typing-wrapper">
              <span className="typing-text text-gradient">
                {text}
              </span>

              <span className="caret-cursor" />
            </span>
          </h2>

          <p className="home-description" align="left">
            Around 11 years of experience building scalable automation frameworks, AI-assisted testing solutions, and worked in high-performing QA teams across Retail and Travel domains.
          </p>

          <div className="home-buttons">

            <a
              href="#experience"
              className="primary-btn btn-gold"
            >
              View Experience →
            </a>

            <a
              href="https://drive.google.com/uc?export=download&id=1ZXRBnU5t87ds9zJr1cx_nPToZsTmiuUC"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn btn-outline-white"
            >
              📄 Download Resume
            </a>

          </div>

          <div className="home-info">
            <p>📍 Hyderabad, India</p>
            <p>✉ mana.santoshkumar@gmail.com</p>
          </div>

        </div>

        {/* RIGHT */}
        <div className="home-right">

          <div className="portrait-wrapper">

            <div className="halo-glow" />

            <div className="profile-card glass glass-shimmer glow-yellow">

              <div className="profile-image-frame">
                <img
                  src="https://i.postimg.cc/VL2tm7WK/Chat-GPT-Image-May-21-2026-03-11-20-PM.png"
                  alt="Punnam Santosh Kumar"
                  className="profile-image"
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              </div>

              <div className="stats-container">

                <div className="stat-box card-hover">
                  <h3 className="text-gradient">
                    {years}+
                  </h3>
                  <p>Years</p>
                </div>

                <div className="stat-box card-hover">
                  <h3 className="text-gradient">
                    {coverage}%
                  </h3>
                  <p>Coverage</p>
                </div>

                <div className="stat-box card-hover">
                  <h3 className="text-gradient">
                    {speed}%
                  </h3>
                  <p>Faster QA</p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Home;