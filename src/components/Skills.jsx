import Reveal from "./Reveal";
import "./Skills.css";

const skills = {
  Frontend: ["React.js", "JavaScript", "HTML5", "CSS3"],
  Styling: ["Tailwind CSS", "Bootstrap"],
  "Tools & Libraries": [
    "React Query",
    "Axios",
    "Redux",
    "React Hook Form",
    "Git",
    "GitHub",
  ],
};

function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal>
        <div className="section-label">Skills</div>
        <h2 className="section-title">What I work with</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([title, items]) => (
            <div key={title} className="skill-card">
              <div className="skill-card-title">{title}</div>
              <div className="skill-tags">
                {items.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default Skills;
