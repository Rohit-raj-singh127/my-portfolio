
import './App.css'
import { useState } from 'react'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">MyPortfolio.</h2>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* HOME SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Rohit Singh</span>
          </h1>

          <h2>I'm a Full Stack Developer</h2>

          <p className="description">
            I am a passionate Full Stack Developer focused on building
            modern, responsive and scalable web applications. I love
            creating beautiful user interfaces and powerful backend
            solutions using modern technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn outline">Contact Me</a>
          </div>
        </div>

       <div className="hero-image">
  <img
    src="/Rohit%20Singh%E2%80%99s%20Neon%20Developer%20Portfolio.png"
    alt="Rohit Singh working on a laptop"
    className="profile-photo"
  />
</div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about section" id="about">
        <p className="small-title">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>

        <div className="about-card">
          <h3>Hello! I'm Rohit Singh</h3>
          <p>
            I am a dedicated Full Stack Developer with a passion for
            building complete web applications. I enjoy working with
            frontend technologies, backend development, REST APIs and
            databases. I continuously learn new technologies and
            improve my development skills.
          </p>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="section" id="skills">
        <p className="small-title">WHAT I KNOW</p>
        <h2>My <span>Skills</span></h2>

        <div className="grid">

          <div className="skill-card">
            <h3>Frontend</h3>
            <p>HTML, CSS, JavaScript, React.js, etc.</p>
          </div>

          <div className="skill-card">
            <h3>Backend</h3>
            <p>Node.js, Express.js, etc.</p>
          </div>

          <div className="skill-card">
            <h3>Database</h3>
            <p>MongoDB, MySQL, etc.</p>
          </div>

          <div className="skill-card">
            <h3>Tools</h3>
            <p>Git, GitHub, VS Code, etc.</p>
          </div>

          <div className="skill-card">
            <h3>Testing & API</h3>
            <p>Postman, REST API, API Testing, etc.</p>
          </div>

          <div className="skill-card">
            <h3>Deployment</h3>
            <p>Netlify, Vercel, etc.</p>
          </div>

        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section" id="projects">
        <p className="small-title">MY RECENT WORK</p>
        <h2>My <span>Projects</span></h2>

        <div className="grid">

          <div className="project-card">
            <div className="project-icon">🌐</div>
            <h3>Portfolio Website</h3>
            <p>A personal website built using React and CSS.</p>
            <span>React • CSS</span>
          </div>

          <div className="project-card">
            <div className="project-icon">🛒</div>
            <h3>E-Commerce Website</h3>
            <p>A modern online shopping website design.</p>
            <span>HTML • CSS • JavaScript</span>
          </div>

          <div className="project-card">
            <div className="project-icon">📱</div>
            <h3>Responsive Website</h3>
            <p>A website that works on mobile and desktop.</p>
            <span>React • Responsive CSS</span>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact" id="contact">
        <p className="small-title">LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>

        <div className="about-card">
          <p>Have a project or opportunity? Let's talk!</p>

          <a
            href="mailto:singhrohitrag49@gmail.com"
            className="btn"
          >
            Send Me an Email
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Rohit Singh. All Rights Reserved.</p>
        <p>Made with ❤️ using React</p>
      </footer>
    </>
  )
}

export default App
