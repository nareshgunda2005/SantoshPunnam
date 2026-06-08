import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_zel2qk7",
        "template_cwinf17",
        form.current,
        "rUf9cHzdsZzhNiiB8"
      )
      .then(
        () => {
          alert("Message sent successfully! 🚀");
          form.current.reset();
        },
        (error) => {
          console.log(error);
          alert("Failed to send message. Please try again.");
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">

        <div className="contact-header">
          <span className="skills-tag">
            <span className="dot"></span>
            Contact
          </span>

          <h1 className="title">
            Let's Build Something Amazing
          </h1>

          <p className="skills-subtitle">
            Have an internship opportunity, project idea or
            collaboration in mind? I'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">

          {/* LEFT SIDE */}

          <div className="contact-card">

            <h2>Get in Touch</h2>

            <p>
              Reach out through the form or connect
              directly using the details below.
            </p>

            <div className="contact-info">

              <div className="info-item">
                <div className="info-icon">📧</div>

                <div>
                  <span>Email</span>
                  <h4>mana.santosh9991@gmail.com</h4>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📱</div>

                <div>
                  <span>Phone</span>
                  <h4>+91 9964260296</h4>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📍</div>

                <div>
                  <span>Location</span>
                  <h4>Hyderabad, India</h4>
                </div>
              </div>

            </div>

            <div className="social-links">

              <a
                href="https://www.linkedin.com/in/punnam-kumar-087312100/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/kumarp85"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a href="mailto:mana.santosh9991@gmail.com">
                Email
              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="contact-card">

            <form
              ref={form}
              onSubmit={sendEmail}
              className="contact-form"
            >

              <div className="form-row">

                <div>
                  <label>Name</label>

                  <input
                    type="text"
                    name="from_name"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div>
                  <label>Email</label>

                  <input
                    type="email"
                    name="reply_to"
                    placeholder="you@example.com"
                    required
                  />
                </div>

              </div>

              <label>Subject</label>

              <input
                type="text"
                name="subject"
                placeholder="Job Description"
                required
              />

              <label>Message</label>

              <textarea
                name="message"
                rows="6"
                placeholder="Tell me about your project..."
                required
              ></textarea>

              <button
                type="submit"
                className="send-btn"
              >
                Send Message 🚀
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;