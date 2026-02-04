function About() {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT */}
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I'm <strong>Arushi</strong>, a passionate Frontend Developer who loves
            building clean, modern and user-friendly web interfaces.
            I focus on writing maintainable code and creating smooth
            user experiences.
          </p>

          <p>
            I enjoy working with <strong>React</strong>, designing responsive
            layouts, and turning ideas into real-world products.
          </p>
        </div>

        {/* RIGHT */}
        <div className="about-cards">
          <div className="about-card">
            <h3>10+</h3>
            <span>Projects</span>
          </div>
          <div className="about-card">
            <h3>Fresher</h3>
            <span>Experience</span>
          </div>
          <div className="about-card">
            <h3>Frontend</h3>
            <span>Specialization</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
