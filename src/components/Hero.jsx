function Hero() {
  return (
    <section className="hero">
      {/* LEFT CONTENT – SAME */}
      <div className="hero-left">
        <span className="badge">👋 Hello</span>

        <h1>
          I'm <span className="name">Arushi</span>
          <br />
          Frontend Developer
        </h1>

        <p>
          I design and build modern, responsive and visually appealing
          web interfaces using React.
        </p>

        <div className="hero-btns">
          <button className="btn primary">Portfolio</button>
          <button className="btn outline">Hire Me</button>
        </div>
      </div>

      {/* RIGHT SIDE – ONLY NEW THING */}
      <div className="hero-right">
        <div className="avatar-wrapper">
          <img src="/avatar.png" alt="avatar" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
