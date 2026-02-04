import { useState } from "react";

const skills = [
  { name: "HTML & CSS", bg: "bg-blue" },
  { name: "JavaScript", bg: "bg-purple" },
  { name: "React", bg: "bg-pink" },
  { name: "Bootstrap", bg: "bg-indigo" },
];

function Skills() {
  const [activeBg, setActiveBg] = useState("bg-blue");

  return (
    <section className={`skills-section ${activeBg}`}>
      <h2 className="skills-title">Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="skill-card"
            onClick={() => setActiveBg(skill.bg)}
          >
            {skill.name}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
