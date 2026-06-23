import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaReact,
  FaNodeJs,
  FaJava,
  FaAws,
} from "react-icons/fa";
import {
  SiMongodb,
  SiSpringboot,
  SiJavascript,
  SiMysql,
  SiExpress,
} from "react-icons/si";
import "./App.css";

const projects = [
  {
    title: "BillMate SaaS",
    desc: "Mobile-first billing SaaS for invoices, PDF download, Excel reports, customers and products.",
    tech: "React, Node, MongoDB, MUI",
  },
  {
    title: "Saathi Ride Sharing",
    desc: "Community-based ride sharing app with ride offers, ride search, referrals and user verification.",
    tech: "React, Node, MongoDB",
  },
  {
    title: "E-Commerce Platform",
    desc: "Full stack e-commerce app with seller product management, cart, orders and authentication.",
    tech: "React, Spring Boot, MySQL",
  },
];

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo" style={{ display: "flex", flexDirection: "column", alignItems: "left" }}>
          <h2>Arun Ayothi</h2>
          <p>arundani002@gmail.com</p>
        </div>
        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="tag">Full Stack Developer</p>
          <h1>
            Building modern, scalable and beautiful web applications.
          </h1>
          <p className="hero-text">
            I’m Arun Ayothi, a MERN and Java Full Stack Developer focused on
            creating clean, secure and production-ready applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn secondary">Contact Me</a>
          </div>
        </div>

        <div className="hero-card">
          <h3>2+ Years</h3>
          <p>Software Development Experience</p>
          <span>MERN • Java • Spring Boot • AWS</span>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a passionate Full Stack Developer experienced in building
          responsive frontend interfaces, secure backend APIs, authentication
          systems, dashboards, SaaS apps and real-world business applications.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          <Skill icon={<FaReact />} name="React JS" />
          <Skill icon={<FaNodeJs />} name="Node JS" />
          <Skill icon={<SiExpress />} name="Express JS" />
          <Skill icon={<SiMongodb />} name="MongoDB" />
          <Skill icon={<FaJava />} name="Java" />
          <Skill icon={<SiSpringboot />} name="Spring Boot" />
          <Skill icon={<SiMysql />} name="MySQL" />
          <Skill icon={<FaAws />} name="AWS" />
          <Skill icon={<SiJavascript />} name="JavaScript" />
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Featured Projects</h2>
        <div className="project-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <span>{project.tech}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section experience">
        <h2>Experience</h2>
        <div className="timeline-card">
          <h3>Full Stack Developer</h3>
          <p>Aviar Technology Services</p>
          <span>Oct 2024 - Present</span>
          <ul>
            <li>Developed production-grade React and Node.js applications.</li>
            <li>Built REST APIs, dashboards, authentication and admin modules.</li>
            <li>Worked on SaaS, education, dispute resolution and mobile apps.</li>
          </ul>
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>Let’s Build Something Great</h2>
        <p>
          I’m open to full stack, backend and software developer opportunities.
        </p>

        <div className="contact-links">
          <a href="mailto:arundani002@gmail.com">
            <FaEnvelope /> Email
          </a>
          <a href="https://github.com/ArunDani002" target="_blank">
            <FaGithub /> GitHub
          </a>
          <a href="https://linkedin.com/in/arundani002" target="_blank">
            <FaLinkedin /> LinkedIn
          </a>
        </div>
      </section>

      <footer>
        © 2026 Arun Ayothi. Built with React JS.
      </footer>
    </div>
  );
}

function Skill({ icon, name }) {
  return (
    <div className="skill-card">
      {icon}
      <span>{name}</span>
    </div>
  );
}

export default App;