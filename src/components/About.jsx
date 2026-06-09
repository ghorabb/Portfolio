import Reveal from "./Reveal";
import "./About.css";

function About() {
  return (
    <section id="about" className="section">
      <Reveal>
        <div className="section-label">About</div>
        <h2 className="section-title">Who I am</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              Frontend Developer specializing in React.js with a passion for
              building scalable, maintainable user interfaces. Experienced in
              hospital management systems, dashboards, and e-commerce platforms.
            </p>
            <p>
              I focus on writing clean, reusable components and integrating APIs
              efficiently. Whether it&apos;s a complex dashboard or a polished
              product page, I care deeply about the experience behind every
              pixel.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-num">4+</div>
              <div className="stat-label">Production Projects</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">4</div>
              <div className="stat-label">Years of CS Education</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">MERN</div>
              <div className="stat-label">Stack Certified — ITI</div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default About;
