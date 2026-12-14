
import { useState } from "react";
import AIChat from "./AIChat";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // Gmail email link
  const emailLink =
    "https://mail.google.com/mail/?view=cm&fs=1&to=chauhandeepa179%40gmail.com&su=Portfolio%20Enquiry&body=Hello%20Deepa%2C%0A%0AI%20visited%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.%0A%0ARegards%2C";

  const skills = [
    {
      title: "Programming Languages",
      items: ["Python", "C"],
    },
    {
      title: "Libraries",
      items: ["NumPy", "Pandas", "Matplotlib"],
    },
    {
      title: "Database",
      items: ["SQL", "MySQL", "PostgreSQL"],
    },
    {
      title: "Core Concepts",
      items: ["Data Structures & Algorithms", "OOP", "DBMS"],
    },
    {
      title: "Frontend Development",
      items: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Tools",
      items: ["Jupyter Notebook", "Google Colab", "VS Code", "Git", "GitHub"],
    },
  ];

  const softSkills = [
    "Communication",
    "Teamwork",
    "Problem-Solving",
    "Time Management",
    "Adaptability",
    "Quick Learning",
  ];

  const projects = [
    {
      number: "01",
      title: "Secure Digital Document Management System",
      tech: "Django • PostgreSQL • React",
      description:
        "Developed a secure system to store, manage, and search legal and investigation documents. Implemented role-based access, encryption, document tracking, and audit logging.",
      link: "https://github.com/DeepaChauhan08?tab=repositories",
    },
    {
      number: "02",
      title: "AI Chatbot",
      tech: "Python • Llama",
      description:
        "Developed an AI chatbot using Python and Llama to interact with users and provide relevant responses. Implemented basic context handling to improve user interaction.",
      link: "https://github.com/DeepaChauhan08?tab=repositories",
    },
    {
      number: "03",
      title: "Handwriting-to-Digital Text Converter",
      tech: "Python • OCR",
      description:
        "Developed an OCR-based system to convert handwritten notes into editable digital text using image processing and text recognition.",
      link: "https://github.com/DeepaChauhan08?tab=repositories",
    },
  ];

  const navItems = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Journey", "#journey"],
    ["Languages", "#languages"],
    ["AI Assistant", "#ai-assistant"],
    ["Contact", "#contact"],
  ];

  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          DC<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          id="main-navigation"
        >
          {navItems.map(([label, link]) => (
            <a key={link} href={link} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* HOME */}
      <section className="hero section" id="home">
        <div className="hero-content">
          <p className="intro">HELLO, I'M DEEPA CHAUHAN</p>

          <h1>
            AI & ML Engineer
            <br />
            <span className="gradient-text">
              Data Analytics Enthusiast.
            </span>
          </h1>

          <p className="hero-description">
            B.Tech Computer Science student specializing in Artificial
            Intelligence and Machine Learning at Brainware University.
            Passionate about programming, intelligent technologies and
            transforming data into meaningful insights.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Projects ↗
            </a>

            <a href="#contact" className="secondary-button">
              Let's Connect
            </a>

            <a
              href="/resume.pdf"
              download="Deepa_Chauhan_Resume.pdf"
              className="secondary-button"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/DeepaChauhan08"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/deepa-chauhan-a7509a2aa/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* AI ANIMATION */}
        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="brain-card">
            <span style={{ fontSize: "75px" }}>✧</span>
            <span>ARTIFICIAL INTELLIGENCE</span>
          </div>

          <div className="floating-card card-one">
            <span>✦</span>
            Machine Learning
          </div>

          <div className="floating-card card-two">
            <span>✧</span>
            Data Analytics
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <p className="section-label">01 / ABOUT ME</p>

        <h2>
          Curious mind.{" "}
          <span className="gradient-text">Creative thinking.</span>
        </h2>

        <p className="about-text">
          I'm Deepa Chauhan, pursuing B.Tech in Computer Science and
          Engineering with a specialization in Artificial Intelligence
          and Machine Learning at Brainware University (2024–2028).
          I enjoy programming, problem-solving, data analysis and
          developing practical technology solutions. I am enthusiastic
          about learning new technologies and seeking internship
          opportunities to gain industry experience.
        </p>

        <div className="stats-grid">
          <div className="stat-card">
            <strong>8.93</strong>
            <span>Current SGPA / 10</span>
          </div>

          <div className="stat-card">
            <strong>AI & ML</strong>
            <span>Specialization</span>
          </div>

          <div className="stat-card">
            <strong>2028</strong>
            <span>Expected Graduation</span>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <p className="section-label">02 / MY TOOLKIT</p>

        <h2>
          Skills & <span className="gradient-text">Technologies.</span>
        </h2>

        <div className="skills-grid">
          {skills.map((group) => (
            <div className="skill-card" key={group.title}>
              <h3>{group.title}</h3>

              <div className="tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h3 style={{ marginTop: "40px", marginBottom: "18px" }}>
          Soft Skills
        </h3>

        <div className="tags">
          {softSkills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <p className="section-label">03 / WHAT I'VE BUILT</p>

        <h2>
          Featured <span className="gradient-text">Projects.</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                {project.number} / PROJECT
              </div>

              <p className="project-category">{project.tech}</p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <a
                className="project-link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                Find on GitHub ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS AND CERTIFICATIONS */}
      <section className="section" id="journey">
        <p className="section-label">
          04 / ACHIEVEMENTS & CERTIFICATIONS
        </p>

        <h2>
          My <span className="gradient-text">Achievements.</span>
        </h2>

        <div className="journey-card">
          <span className="journey-year">2026 • COMPETITION</span>
          <h3>IBM National Hackathon 2026</h3>
          <p>
            Participated in the Campus-Level Online Coding Assessment
            for IBM National Hackathon 2026.
          </p>
        </div>

        <div className="journey-card">
          <span className="journey-year">
            11–12 MARCH 2026 • PARTICIPATION
          </span>

          <h3>Tech Fest 2K26</h3>
          <p>
            Participated in Tech Fest 2K26 held on 11th and
            12th March 2026.
          </p>
        </div>

        <div className="journey-card">
          <span className="journey-year">CERTIFICATION</span>
          <h3>
            Google Cloud – Introduction to Generative AI Studio
          </h3>
        </div>

        <div className="journey-card">
          <span className="journey-year">CERTIFICATION</span>
          <h3>
            Deloitte Australia – Technology Job Simulation
          </h3>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="section" id="languages">
        <p className="section-label">05 / COMMUNICATION</p>

        <h2>
          Languages <span className="gradient-text">I Know.</span>
        </h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Hindi</h3>
            <p>Native Proficiency</p>
          </div>

          <div className="skill-card">
            <h3>English</h3>
            <p>Professional Working Proficiency</p>
          </div>

          <div className="skill-card">
            <h3>Bengali</h3>
            <p>Conversational Proficiency</p>
          </div>
        </div>
      </section>

      {/* AI ASSISTANT */}
      <div id="ai-assistant">
        <AIChat />
      </div>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <p className="section-label">06 / GET IN TOUCH</p>

        <h2>
          Let's build something{" "}
          <span className="gradient-text">great.</span>
        </h2>

        <p>
          I'm open to AI & ML internships, Data Analytics opportunities,
          collaborations and exciting projects. Feel free to connect!
        </p>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Email</h3>
            <a
              href={emailLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              chauhandeepa179@gmail.com ↗
            </a>
          </div>

          <div className="skill-card">
            <h3>Phone</h3>
            <a href="tel:+917318645140">
              +91 7318645140 ↗
            </a>
          </div>

          <div className="skill-card">
            <h3>LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/deepa-chauhan-a7509a2aa/"
              target="_blank"
              rel="noreferrer"
            >
              Connect with me ↗
            </a>
          </div>

          <div className="skill-card">
            <h3>GitHub</h3>
            <a
              href="https://github.com/DeepaChauhan08"
              target="_blank"
              rel="noreferrer"
            >
              Explore my GitHub ↗
            </a>
          </div>
        </div>

        <div style={{ marginTop: "30px" }}>
          <a
            href={emailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            Send Me an Email ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <a href="#home" className="logo">
          DC<span>.</span>
        </a>

        <p>Designed & Developed by Deepa Chauhan © 2026</p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}

export default App;
