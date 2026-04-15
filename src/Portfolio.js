import React from "react";
import "./Portfolio.css";
import photo from "./AKPhoto_12_30_02.jpeg"; // place your photo in the same src folder

const skills = [
  { label: "HTML",       icon: "🌐" },
  { label: "CSS",        icon: "🎨" },
  { label: "JavaScript", icon: "⚡" },
  { label: "React",      icon: "⚛️" },
];

const projects = [
  { label: "Weather App",  icon: "🌤" },
  { label: "Dashboard",    icon: "📊" },
  { label: "Mini Game",    icon: "🎮" },
];

export default function Portfolio() {
  return (
    <div className="portfolio">

      {/* PROFILE */}
      <div className="profile-card">
        <img src={photo} alt="Ankit Kushwaha" />
        <div className="profile-info">
          <h2>Ankit Kushwaha</h2>
          <p>Frontend Developer | React Learner</p>
          <div className="profile-badge">🟢 Open to work</div>
        </div>
      </div>

      {/* ABOUT */}
      <div className="p-card">
        <h3>About Me</h3>
        <p>
          Hi, I'm Ankit Kushwaha, a passionate Frontend Developer and React learner.
          I enjoy building modern and responsive web applications using HTML, CSS,
          JavaScript, and React. I am always eager to learn new technologies and
          improve my skills.
        </p>
      </div>

      {/* SKILLS */}
      <div className="p-card">
        <h3>Skills</h3>
        <div className="skills">
          {skills.map(s => (
            <span key={s.label}>{s.icon} {s.label}</span>
          ))}
        </div>
      </div>

      {/* PROJECTS */}
      <div className="p-card">
        <h3>Projects</h3>
        <div className="projects">
          {projects.map(p => (
            <div className="project-box" key={p.label}>
              <div style={{ fontSize: "24px", marginBottom: "6px" }}>{p.icon}</div>
              {p.label}
            </div>
          ))}
        </div>
      </div>

      {/* CONTACT */}
      <div className="p-card">
        <h3>Contact</h3>
        <div className="contact-row">
          <span className="contact-icon">📧</span>
          <a href="mailto:ankitkushwaha7275@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>
            ankitkushwaha7275@gmail.com
          </a>
        </div>
        <div className="contact-row">
          <span className="contact-icon">🐙</span>
          <a href="https://github.com/Ankit727519" target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
            github.com/Ankit727519
          </a>
        </div>
        <div className="contact-row">
          <span className="contact-icon">💼</span>
          <a href="https://www.linkedin.com/feed/" target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
            linkedin.com/in/Ankit Kushwaha
          </a>
        </div>
      </div>

    </div>
  );
}
