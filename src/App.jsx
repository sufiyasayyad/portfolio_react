// ==========================================
// MY FIRST REACT PORTFOLIO WEBSITE
// Everything is inside App.jsx
// ==========================================

import React from "react";

export default function App() {

  // 1. My personal information
  const name = "Your Name";
  const role = "Frontend Developer";
  const description =
    "I build beautiful, responsive and user-friendly websites using modern web technologies.";

  // 2. My skills
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Bootstrap",
    "Git & GitHub",
  ];

  // 3. My projects
  const projects = [
    {
      number: "01",
      title: "Portfolio Website",
      description:
        "A personal portfolio website to showcase my skills and projects.",
      tech: "React • CSS • JavaScript",
      link: "https://github.com/",
    },
    {
      number: "02",
      title: "Landing Page",
      description:
        "A modern and responsive landing page with a clean design.",
      tech: "HTML • CSS • JavaScript",
      link: "https://github.com/",
    },
    {
      number: "03",
      title: "Weather App",
      description:
        "A simple weather application with a clean user interface.",
      tech: "React • API • CSS",
      link: "https://github.com/",
    },
  ];

  return (
    <div className="portfolio">

      {/* =================================
          CSS STYLES - All CSS is here
      ================================== */}

      <style>{`

        /* Basic reset */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          scroll-behavior: smooth;
        }

        body {
          font-family: Arial, sans-serif;
          background: #080d19;
          color: #ffffff;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        /* Main website container */
        .portfolio {
          width: 100%;
          overflow: hidden;
        }

        /* Navigation bar */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 9%;
          background: #080d19;
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid #202a3b;
        }

        .logo {
          font-size: 25px;
          font-weight: bold;
          color: #60a5fa;
        }

        .nav-links {
          display: flex;
          gap: 30px;
          list-style: none;
        }

        .nav-links a {
          color: #cbd5e1;
          font-size: 14px;
          transition: 0.3s;
        }

        .nav-links a:hover {
          color: #60a5fa;
        }

        /* Hero section */
        .hero {
          min-height: 620px;
          padding: 100px 9%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 50px;
        }

        .hero-content {
          max-width: 650px;
        }

        .hello {
          color: #60a5fa;
          font-size: 17px;
          margin-bottom: 18px;
        }

        .hero h1 {
          font-size: clamp(40px, 6vw, 68px);
          line-height: 1.15;
          margin-bottom: 15px;
        }

        .hero h1 span {
          color: #60a5fa;
        }

        .hero h2 {
          font-size: 25px;
          color: #cbd5e1;
          margin-bottom: 20px;
        }

        .hero p {
          color: #94a3b8;
          font-size: 16px;
          line-height: 1.8;
          margin-bottom: 30px;
        }

        /* Buttons */
        .buttons {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        .btn {
          padding: 14px 25px;
          border-radius: 8px;
          font-weight: bold;
          display: inline-block;
          transition: 0.3s;
        }

        .primary-btn {
          background: #3b82f6;
          color: white;
        }

        .primary-btn:hover {
          background: #2563eb;
          transform: translateY(-3px);
        }

        .secondary-btn {
          border: 1px solid #475569;
          color: white;
        }

        .secondary-btn:hover {
          border-color: #60a5fa;
          color: #60a5fa;
        }

        /* Profile card */
        .profile-card {
          width: 280px;
          height: 280px;
          flex-shrink: 0;
          border-radius: 50%;
          background: linear-gradient(
            135deg,
            #2563eb,
            #9333ea
          );
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 100px;
          box-shadow: 0 0 80px #2563eb55;
        }

        /* Common section styles */
        .section {
          padding: 90px 9%;
        }

        .section-title {
          font-size: 36px;
          text-align: center;
          margin-bottom: 15px;
        }

        .section-title span {
          color: #60a5fa;
        }

        .section-subtitle {
          text-align: center;
          color: #94a3b8;
          margin-bottom: 50px;
        }

        /* About section */
        .about-text {
          max-width: 750px;
          margin: auto;
          text-align: center;
          color: #94a3b8;
          font-size: 17px;
          line-height: 1.9;
        }

        /* Skills section */
        .skills-container {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 18px;
        }

        .skill {
          padding: 18px 30px;
          background: #111c30;
          border: 1px solid #263750;
          border-radius: 10px;
          color: #60a5fa;
          font-weight: bold;
          transition: 0.3s;
        }

        .skill:hover {
          background: #1e3a5f;
          transform: translateY(-5px);
        }

        /* Projects section */
        .projects-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .project-card {
          background: #111c30;
          border: 1px solid #263750;
          padding: 30px;
          border-radius: 15px;
          transition: 0.3s;
        }

        .project-card:hover {
          transform: translateY(-8px);
          border-color: #60a5fa;
        }

        .project-number {
          color: #60a5fa;
          font-size: 14px;
          margin-bottom: 20px;
        }

        .project-card h3 {
          font-size: 22px;
          margin-bottom: 15px;
        }

        .project-card p {
          color: #94a3b8;
          line-height: 1.7;
          margin-bottom: 20px;
        }

        .tech {
          color: #60a5fa;
          font-size: 13px;
          margin-bottom: 20px;
        }

        .project-link {
          color: white;
          font-weight: bold;
        }

        .project-link:hover {
          color: #60a5fa;
        }

        /* Contact section */
        .contact-box {
          max-width: 600px;
          margin: auto;
          text-align: center;
        }

        .contact-box p {
          color: #94a3b8;
          line-height: 1.8;
          margin-bottom: 30px;
        }

        /* Footer */
        .footer {
          text-align: center;
          padding: 30px;
          border-top: 1px solid #263750;
          color: #94a3b8;
          font-size: 14px;
        }

        /* Responsive design for mobile */
        @media (max-width: 850px) {

          .hero {
            flex-direction: column-reverse;
            text-align: center;
            padding-top: 70px;
          }

          .hero-content {
            max-width: 100%;
          }

          .buttons {
            justify-content: center;
          }

          .projects-container {
            grid-template-columns: repeat(2, 1fr);
          }

          .profile-card {
            width: 220px;
            height: 220px;
            font-size: 80px;
          }

        }

        @media (max-width: 600px) {

          .navbar {
            padding: 20px 5%;
            flex-direction: column;
            gap: 20px;
          }

          .nav-links {
            gap: 15px;
            flex-wrap: wrap;
            justify-content: center;
          }

          .nav-links a {
            font-size: 12px;
          }

          .hero {
            padding: 60px 6%;
          }

          .hero h2 {
            font-size: 20px;
          }

          .section {
            padding: 65px 6%;
          }

          .section-title {
            font-size: 29px;
          }

          .projects-container {
            grid-template-columns: 1fr;
          }

        }

      `}</style>

      {/* =================================
          1. NAVIGATION BAR
      ================================== */}

      <nav className="navbar">

        {/* Website logo */}
        <div className="logo">
          MyPortfolio.
        </div>

        {/* Navigation links */}
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

      </nav>

      {/* =================================
          2. HOME / HERO SECTION
      ================================== */}

      <section className="hero" id="home">

        <div className="hero-content">

          <div className="hello">
            Hello, Welcome to my Page!
          </div>

          <h1>
            I'm <span>{name}</span>
          </h1>

          <h2>{role}</h2>

          <p>{description}</p>

          {/* Hero buttons */}
          <div className="buttons">

            <a href="#projects" className="btn primary-btn">
              View My Work
            </a>

            <a href="#contact" className="btn secondary-btn">
              Contact Me
            </a>

          </div>

        </div>

        {/* Simple profile avatar */}
        <div className="profile-card">
          <img src="" alt="" />
        </div>

      </section>

      {/* =================================
          3. ABOUT SECTION
      ================================== */}

      <section className="section" id="about">

        <h2 className="section-title">
          About <span>Me</span>
        </h2>

        <p className="section-subtitle">
          Get to know me
        </p>

        <div className="about-text">

          <p>
            Hello! I'm {name}, a passionate {role}.
            I enjoy creating modern websites and learning
            new technologies. My goal is to build websites
            that look beautiful and provide a great
            experience for users.
          </p>

        </div>

      </section>

      {/* =================================
          4. SKILLS SECTION
      ================================== */}

      <section className="section" id="skills">

        <h2 className="section-title">
          My <span>Skills</span>
        </h2>

        <p className="section-subtitle">
          Technologies I work with
        </p>

        <div className="skills-container">

          {/* Map displays every skill automatically */}
          {skills.map((skill, index) => (

            <div className="skill" key={index}>
              {skill}
            </div>

          ))}

        </div>

      </section>

      {/* =================================
          5. PROJECTS SECTION
      ================================== */}

      <section className="section" id="projects">

        <h2 className="section-title">
          My <span>Projects</span>
        </h2>

        <p className="section-subtitle">
          Some of my recent work
        </p>

        <div className="projects-container">

          {/* Display all project cards using map */}
          {projects.map((project) => (

            <div className="project-card" key={project.number}>

              <div className="project-number">
                PROJECT {project.number}
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech">
                {project.tech}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project →
              </a>

            </div>

          ))}

        </div>

      </section>

      {/* =================================
          6. CONTACT SECTION
      ================================== */}

      <section className="section" id="contact">

        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>

        <p className="section-subtitle">
          Let's work together!
        </p>

        <div className="contact-box">

          <p>
            Have a project idea or want to work together?
            Feel free to contact me. I would love to hear
            from you!
          </p>

          {/* Replace this email with your real email */}
          <a
            href="mailto:yourmail@example.com"
            className="btn primary-btn"
          >
            Send Me an Email ✉
          </a>

        </div>

      </section>

      {/* =================================
          7. FOOTER SECTION
      ================================== */}

      <footer className="footer">

        <p>
          © 2026 {name}. All Rights Reserved.
        </p>

        <p style={{ marginTop: "10px" }}>
          Made with ❤️ using React
        </p>

      </footer>

    </div>
  );
}