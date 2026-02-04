function Projects() {
  return (
    <section className="projects-section">
      <h2 className="section-title reveal">Projects</h2>

      <div className="container">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="glass-card">
              <h5>Portfolio Website</h5>
              <p>React + Blue Pink UI Portfolio</p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="glass-card">
              <h5>Todo App</h5>
              <p>Task management app using React</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
