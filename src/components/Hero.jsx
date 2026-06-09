import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-orb hero-orb1" />
        <div className="hero-orb hero-orb2" />
      </div>
      <div className="hero-content">
        <div className="hero-tag">Frontend Developer</div>
        <h1 className="hero-name">
          Khaled
          <br />
          <em>Ghorab.</em>
        </h1>
        <p className="hero-desc">
          Specializing in React.js — building responsive dashboards, scalable
          web applications, and seamless user experiences that users love.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn-primary">
            View Projects
          </a>
          <a href="/Khaled Ghorab.pdf" className="btn-outline" target="_blank">
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
