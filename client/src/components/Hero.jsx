function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Hi, I'm <span>Md. Naimur Rahman</span></h1>
            <h2>Software Engineer | MERN Stack Developer</h2>
            <p>
              Building scalable web applications with modern technologies.
              Passionate about creating efficient and user-friendly solutions.
            </p>
            <a href="#projects" className="cta-btn">View My Work</a>
            <div className="social-icons">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <img src="/images/icons/twitter.png" alt="Twitter" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <img src="/images/icons/facebook.png" alt="Facebook" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <img src="/images/icons/insta.png" alt="Instagram" />
              </a>
            </div>
          </div>
          <div className="hero-image">
            <img src="/images/naimur.png" alt="Md. Naimur Rahman" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero