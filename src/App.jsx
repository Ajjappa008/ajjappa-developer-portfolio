
import { motion } from "motion/react";
import {
  Mail,
  ArrowUpRight,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Sparkles,
  Terminal,
  Trophy,
  MapPin,
  Download,
  Phone,
  Award,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./App.css";

const EMAIL = "khilareajjappa@gmail.com";
const PHONE = "+918970177089";
const GITHUB = "https://github.com/Ajjappa008";
const LINKEDIN = "https://www.linkedin.com/in/ajjappa-khilare/";
const RESUME = "/Ajjappa_Resume_Ai.pdf";

const skills = [
  { name: "Java", icon: "☕", category: "Programming" },
  { name: "HTML & CSS", icon: "🎨", category: "Frontend" },
  { name: "JavaScript", icon: "🟨", category: "Frontend" },
  { name: "React.js", icon: "⚛️", category: "Frontend" },
  { name: "Spring Boot", icon: "🍃", category: "Backend" },
  { name: "Spring AI", icon: "🤖", category: "AI Integration" },
  { name: "JDBC", icon: "🔌", category: "Backend" },
  { name: "REST APIs", icon: "🔗", category: "Backend" },
  { name: "MySQL / SQL", icon: "🐬", category: "Database" },
  { name: "Spring Security", icon: "🔐", category: "Security" },
  { name: "JWT", icon: "🛡️", category: "Security" },
  { name: "Git & GitHub", icon: "🐙", category: "Tools" },
  { name: "Postman", icon: "📮", category: "Tools" },
  { name: "VS Code", icon: "💻", category: "Tools" },
  { name: "Eclipse IDE", icon: "🌑", category: "Tools" },
];

const projects = [
  {
    number: "01",
    name: "MediSlot AI",
    description:
      "A full-stack healthcare appointment management platform built using Java, Spring Boot, React and MySQL. Supports Patient, Doctor and Admin roles, RBAC, REST APIs, doctor verification and appointment scheduling. Integrated Spring AI and Google Gemini with a Qdrant-powered Retrieval-Augmented Generation (RAG) architecture for context-aware AI responses.",
    tags: [
      "Java",
      "Spring Boot",
      "Spring AI",
      "Google Gemini",
      "Qdrant",
      "React",
      "MySQL",
    ],
    icon: "🏥",
    accent: "purple",
    status: "AI-Powered Full Stack",
    links: [
      {
        label: "Frontend",
        url: "https://github.com/Ajjappa008/medislot-frontend",
      },
      {
        label: "Backend",
        url: "https://github.com/Ajjappa008/medislot-backend",
      },
    ],
  },
  {
    number: "02",
    name: "SmartBank",
    description:
      "A full-stack digital banking application built with Spring Boot, React and MySQL. Implements JWT authentication, Spring Security, BCrypt password encryption, account creation, balance tracking and banking transactions including deposits, withdrawals and fund transfers with server-side validation and database transaction management.",
    tags: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "React",
      "JWT",
      "BCrypt",
      "MySQL",
    ],
    icon: "🏦",
    accent: "blue",
    status: "Full Stack Banking",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Ajjappa008/SmartBank",
      },
    ],
  },
  {
    number: "03",
    name: "Gym Management System",
    description:
      "A gym management application developed using Java, Spring Boot, React.js and MySQL, with REST APIs connecting the frontend and backend.",
    tags: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "REST APIs",
    ],
    icon: "🏋️",
    accent: "pink",
    status: "Full Stack Project",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Ajjappa008/Gym_management",
      },
    ],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="section-heading"
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </motion.div>
  );
}

function App() {
  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <span className="logo-mark">A.</span>
          <span>
            DEV<span className="purple">FOLIO</span>
          </span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-cta">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero section-container" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="availability">
              <span className="status-dot"></span>
              Open to Software Engineering Opportunities
            </div>

            <p className="hero-greeting">HELLO, WORLD! I'M</p>

            <h1>
              Ajjappa
              <br />
              <span className="gradient-text">Khilare.</span>
            </h1>

            <h2 className="hero-role">
              Java Full Stack Developer
            </h2>

            <p className="hero-description">
              Computer Science graduate passionate about building
              secure backend systems, AI-powered applications and
              modern web experiences using Java, Spring Boot,
              React and MySQL. I enjoy solving problems and
              turning ideas into practical software.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a
                href={RESUME}
                className="secondary-button"
                download="Ajjappa_Khilare_Resume.pdf"
              >
                Download Resume <Download size={17} />
              </a>
            </div>

            <div className="social-links">
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={19} />
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={19} />
              </a>

              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </motion.div>

          {/* PROFILE CARD */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="profile-card">
              <div className="profile-top">
                <span className="profile-label">
                  DEVELOPER PROFILE
                </span>
                <Sparkles size={18} color="#a78bfa" />
              </div>

              <div className="profile-avatar">
                <img
                  src="/profile.webp"
                  alt="Ajjappa Khilare"
                />
              </div>

              <h3>Ajjappa Khilare</h3>
              <p>Java • Spring Boot • React • MySQL</p>

              <div className="profile-divider"></div>

              <div className="profile-location">
                <MapPin size={15} />
                Bengaluru, India
              </div>

              <div className="profile-bottom">
                <span>GATE 2026 Qualified • CSE Graduate</span>
                <span className="profile-online"></span>
              </div>
            </div>

            <motion.div
              className="floating-badge badge-java"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ☕ Java
            </motion.div>

            <motion.div
              className="floating-badge badge-react"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
            >
              ⚛ React
            </motion.div>
          </motion.div>
        </section>

        {/* STATS */}
        <section className="stats-grid section-container">
          {[
            {
              value: "300+",
              label: "LeetCode Problems",
              icon: <Code2 />,
            },
            {
              value: "8.52",
              label: "B.E. CGPA",
              icon: <GraduationCap />,
            },
            {
              value: "94.56%",
              label: "SSLC Percentage",
              icon: <Award />,
            },
            {
              value: "GATE",
              label: "2026 Qualified",
              icon: <Trophy />,
            },
          ].map((stat, index) => (
            <motion.div
              className="stat-card"
              key={stat.label}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="stat-icon">{stat.icon}</div>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </section>

        {/* ABOUT */}
        <section
          className="about-section section-container"
          id="about"
        >
          <SectionHeading
            eyebrow="GET TO KNOW ME"
            title="About Me."
            subtitle="A little about my journey into software development."
          />

          <motion.div
            className="about-card"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="about-icon">
              <Terminal size={30} />
            </div>

            <div>
              <h3>Turning ideas into working software.</h3>

              <p>
                I'm Ajjappa Khilare, a Computer Science graduate
                from VSM's Somashekar Kotiwale Institute of
                Technology, with a CGPA of 8.52. I have a strong
                foundation in Java, programming fundamentals and
                full-stack application development.
              </p>

              <p>
                My project experience includes building a
                healthcare appointment platform with an AI
                assistant using Spring AI, Google Gemini and
                Qdrant, along with a secure digital banking
                application. I'm interested in backend engineering,
                full-stack development and building reliable
                software that solves practical problems.
              </p>
            </div>
          </motion.div>
        </section>

        {/* SKILLS */}
        <section
          className="skills-section section-container"
          id="skills"
        >
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title="Technologies I Work With."
            subtitle="Languages, frameworks and tools used in my development work."
          />

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                className="skill-card"
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <span className="skill-emoji">{skill.icon}</span>
                <h3>{skill.name}</h3>
                <p>{skill.category}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section
          className="projects-section section-container"
          id="projects"
        >
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Featured Projects."
            subtitle="Applications built with backend, frontend and AI technologies."
          />

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card ${project.accent}`}
                key={project.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
              >
                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>
                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <div className="project-art">
                  <span>{project.icon}</span>
                </div>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-footer">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name} ${link.label} repository`}
                    >
                      <FaGithub size={16} />
                      {link.label}
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* EDUCATION & EXPERIENCE */}
        <section
          className="experience-section section-container"
          id="journey"
        >
          <SectionHeading
            eyebrow="MY JOURNEY"
            title="Education & Experience."
            subtitle="The academic and professional foundation behind my development journey."
          />

          <div className="journey-grid">
            <motion.div
              className="journey-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <GraduationCap size={27} />
              <span className="journey-type">EDUCATION</span>
              <h3>B.E. – Computer Science</h3>
              <p>
                VSM's Somashekar Kotiwale Institute of Technology,
                Nipani
              </p>
              <strong>Dec 2022 – May 2026</strong>
              <strong>CGPA: 8.52</strong>
            </motion.div>

            <motion.div
              className="journey-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <BriefcaseBusiness size={27} />
              <span className="journey-type">TRAINING</span>
              <h3>Java Full Stack Trainee</h3>
              <p>Dhee Coding Lab, BTM Layout, Bengaluru</p>
              <strong>
                Full Stack Development Training
              </strong>
              <strong>
                Cloud & DevOps Fundamentals
              </strong>
            </motion.div>

            <motion.div
              className="journey-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <GraduationCap size={27} />
              <span className="journey-type">SCHOOL EDUCATION</span>
              <h3>SSLC</h3>
              <p>Morarji Desai Residential School, Sankeshwar</p>
              <strong>June 2019 – May 2020</strong>
              <strong>Percentage: 94.56%</strong>
            </motion.div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="about-section section-container">
          <SectionHeading
            eyebrow="MILESTONES"
            title="Achievements."
            subtitle="Consistency, learning and continuous improvement."
          />

          <div className="stats-grid">
            <motion.div
              className="stat-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Trophy size={27} />
              <h3>200 Days</h3>
              <p>LeetCode Streak Badge</p>
            </motion.div>

            <motion.div
              className="stat-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Code2 size={27} />
              <h3>300+</h3>
              <p>Problems Solved</p>
            </motion.div>

            <motion.div
              className="stat-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Award size={27} />
              <h3>GATE 2026</h3>
              <p>Qualified</p>
            </motion.div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          className="contact-section section-container"
          id="contact"
        >
          <motion.div
            className="contact-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Sparkles size={28} className="contact-sparkle" />

            <span className="eyebrow">
              HAVE A PROJECT OR OPPORTUNITY?
            </span>

            <h2>
              Let's Build Something{" "}
              <span className="gradient-text">Great.</span>
            </h2>

            <p>
              I'm open to software engineering opportunities,
              collaborations and interesting projects.
              Feel free to connect with me.
            </p>

            <a
              href={`mailto:${EMAIL}`}
              className="primary-button"
            >
              Say Hello <Mail size={18} />
            </a>

            <div className="contact-details">
              <a href={`mailto:${EMAIL}`}>
                <Mail size={17} />
                {EMAIL}
              </a>

              <a href={`tel:${PHONE}`}>
                <Phone size={17} />
                {PHONE}
              </a>

              <span>
                <MapPin size={17} />
                Bengaluru, India
              </span>
            </div>

            <div className="social-links contact-socials">
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={19} />
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={19} />
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-container">
        <a href="#home" className="logo">
          <span className="logo-mark">A.</span>
          DEVFOLIO
        </a>

        <p>
          Designed & Built by Ajjappa Khilare with React.
        </p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
