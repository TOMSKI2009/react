function About() {
  return (
    <section id="about" className="about">
      <div className="section-inner">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate developer with a keen eye for design and a love for
              building things that live on the web. My journey in web development
              started with curiosity and has evolved into a full-fledged career
              crafting digital experiences.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies,
              contributing to open source, or diving into a good book. I believe
              in continuous learning and pushing the boundaries of what's
              possible on the web.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-num">2+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-num">20+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-num">5+</span>
                <span className="stat-label">Technologies</span>
              </div>
            </div>
          </div>
          <div className="about-visual">
            <div className="about-card">
              <div className="about-card-inner">
                <div className="code-block">
                  <span className="code-line">const dev = {'{'}</span>
                  <span className="code-line indent">passion: "coding",</span>
                  <span className="code-line indent">focus: "frontend",</span>
                  <span className="code-line indent">always: "learning"</span>
                  <span className="code-line">{'}'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About