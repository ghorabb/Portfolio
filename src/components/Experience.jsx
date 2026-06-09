import Reveal from "./Reveal";
import "./Experience.css";

function Experience() {
  return (
    <section className="section">
      <Reveal>
        <div className="section-label">Education</div>
        <h2 className="section-title">Training &amp; background</h2>
        <div className="edu-list">
          <div className="edu-card">
            <div className="edu-title">Faculty of Computer Science</div>
            <div className="edu-sub">Damanhur University — 2021 → 2025</div>
          </div>
          <div className="edu-card">
            <div className="edu-title">MERN Stack Training</div>
            <div className="edu-sub">Information Technology Institute (ITI)</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Experience;
