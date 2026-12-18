
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    number: '04',
    title: 'Professional Portfolio',
    type: 'Personal Project · Dec 2026',
    description: 'Responsive React application with component-based architecture, GSAP animations, Git version control and Vercel deployment.',
    skills: ['React.js', 'Vite', 'GSAP', 'Vercel'],
    link: 'https://github.com/saivivek07/professional-portfolio',
    symbol: '</>'
  },
  {
    number: '01',
    title: 'Personal Expense Tracker',
    type: 'Personal Project · Dec 2026',
    description:
      'A Python application for managing income, tracking expenses, analyzing spending patterns and exporting financial reports.',
    skills: ['Python', 'JSON', 'CSV', 'Unit Testing'],
    link: 'https://github.com/saivivek07/personal-expense-tracker',
    symbol: '$_'
  },
  {
    number: '02',
    title: 'ARETE',
    type: 'University Capstone · Aug 2026 – Present',
    description:
      'A collaborative adaptive obstacle game developed for psychology research, focused on participant performance and reaction-time data collection.',
    skills: ['Python', 'Game Development', 'Testing'],
    symbol: '◎'
  },
  {
    number: '03',
    title: 'Interactive Math Quiz',
    type: 'Academic Project · Aug – Dec 2025',
    description:
      'An interactive educational application with intuitive navigation, mathematical questions and user-interface functionality.',
    skills: ['Python', 'C++', 'UI Development'],
    symbol: '∑'
  }
]

const skillGroups = [
  {
    "title": "Programming",
    "skills": [
      "Python",
      "Java",
      "C++",
      "JavaScript",
      "SQL",
      "Rust (Foundational)"
    ]
  },
  {
    "title": "AI & Machine Learning",
    "skills": [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "LLMs",
      "Transformers",
      "Generative AI",
      "Model Evaluation"
    ]
  },
  {
    "title": "Web Development",
    "skills": [
      "React.js",
      "HTML",
      "CSS",
      "Vite",
      "GSAP",
      "REST APIs"
    ]
  },
  {
    "title": "Cloud & DevOps Fundamentals",
    "skills": [
      "AWS",
      "EC2",
      "S3",
      "IAM",
      "Lambda",
      "VPC",
      "Linux",
      "Git",
      "GitHub",
      "CI/CD",
      "Vercel"
    ]
  },
  {
    "title": "Testing & Security",
    "skills": [
      "Automated Testing",
      "Debugging",
      "Build Validation",
      "Authentication",
      "Encryption",
      "Network Security"
    ]
  },
  {
    "title": "Automation & Data",
    "skills": [
      "AI-Assisted Development",
      "Business Process Automation",
      "Data Processing",
      "OOP",
      "Databases"
    ]
  }
]

const experience = [
  {
    role: 'ACCESS Mentor',
    company: 'University of North Texas',
    date: 'Aug 2026 — Present',
    description:
      'Conducting individual mentoring sessions, tracking student progress and supporting academic success through goal-setting and follow-ups.'
  },
  {
    role: 'Career Center Mentor',
    company: 'University of North Texas',
    date: 'Aug 2024 — Present',
    description:
      'Leading a team of 11 peer mentors, coordinating training and scheduling, and supporting career readiness and professional development.'
  },
  {
    role: 'Software Developer',
    company: 'Anitha Granites, India',
    date: 'Nov 2023 — May 2024',
    description:
      'Developed and maintained a C++ payroll application to automate employee pay calculations and reduce manual administrative work; diagnosed software defects and supported business workflows.'
  }
]

function App() {
  const page = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const context = gsap.context(() => {
      gsap.from('.hero-animate', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out'
      })

      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.from(element, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 92%',
            once: true
          }
        })
      })
    }, page)

    return () => context.revert()
  }, [])

  return (
    <div ref={page} id="home">
      <header className="navbar">
        <nav className="nav-inner">
          <a className="logo" href="#home">
            SV<span>.</span>
          </a>

          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {['About', 'Projects', 'Skills', 'Experience', 'Contact'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              )
            )}
          </div>
        </nav>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow hero-animate">
              <span className="status-dot"></span>
              Computer Science · Class of 2027
            </div>

            <h1 className="hero-animate">
              Sai Vivek
              <br />
              <span>Mallela.</span>
            </h1>

            <h2 className="hero-animate">
              AI. Software. Cloud & Automation.
            </h2>

            <p className="hero-description hero-animate">
              Computer Science student at the University of North Texas,
              pursuing an Artificial Intelligence Certificate and building practical
              software solutions while expanding my AI, cloud and automation skills.
            </p>

            <div className="actions hero-animate">
              <a className="button primary" href="#projects">
                Explore my work ↗
              </a>
              <a
                className="button secondary"
                href="https://github.com/saivivek07"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                className="button secondary"
                href="https://www.linkedin.com/in/saivivekmallela/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-visual hero-animate" aria-hidden="true">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>
            <div className="visual-core">SV.</div>
            <span className="floating-label label-one">AI / ML</span>
            <span className="floating-label label-two">DEVELOPMENT</span>
            <span className="floating-label label-three">INNOVATION</span>
          </div>
        </section>

        <div className="stats">
          <div>
            <strong>3.5</strong>
            <span>GPA / 4.0</span>
          </div>
          <div>
            <strong>11</strong>
            <span>Peer mentors led</span>
          </div>
          <div>
            <strong>2027</strong>
            <span>Expected graduation</span>
          </div>
        </div>

        <section id="about" className="section reveal">
          <div className="eyebrow">01 / About me</div>
          <h2 className="section-title">
            Building skills.
            <br />
            Solving real problems.
          </h2>

          <div className="about-grid">
            <p>
              I'm a Computer Science student pursuing an Artificial
              Intelligence Certificate at the University of North Texas.
              I enjoy exploring technology, understanding business
              challenges and developing practical solutions.
            </p>

            <p>
              My background in software projects, student mentorship
              and team leadership has shaped how I approach challenges.
              I value continuous learning, collaboration and taking
              ownership of meaningful work.
            </p>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="eyebrow">02 / Selected work</div>
          <h2 className="section-title">Featured projects.</h2>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card reveal" key={project.number}>
                <div className="project-top">
                  <span>{project.number} / PROJECT</span>
                  <span>↗</span>
                </div>

                <div className="project-symbol">{project.symbol}</div>

                <div className="project-type">{project.type}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tags">
                  {project.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                {project.link && (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View repository ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="eyebrow">03 / Technical background</div>
          <h2 className="section-title">Skills & tools.</h2>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card reveal" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="eyebrow">04 / Professional journey</div>
          <h2 className="section-title">Experience.</h2>

          {experience.map((item) => (
            <article className="experience-row reveal" key={item.role}>
              <div className="experience-date">{item.date}</div>
              <div>
                <h3>{item.role}</h3>
                <div className="company">{item.company}</div>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="contact" className="section contact reveal">
          <div className="eyebrow">05 / Get in touch</div>
          <h2 className="section-title">
            Let's build
            <br />
            <span>something meaningful.</span>
          </h2>
          <p>
            Seeking Summer 2027 internships and new graduate opportunities in
            software engineering, AI/ML, cloud engineering and intelligent automation.
          </p>

          <div className="actions">
            <a
              className="button primary"
              href="mailto:saivivekmallela27@gmail.com"
            >
              Email me ↗
            </a>
            <a
              className="button secondary"
              href="https://www.linkedin.com/in/saivivekmallela/"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn ↗
            </a>
          </div>
        </section>

        <footer>
          <span>© 2026 Sai Vivek Mallela</span>
          <a href="#home">Back to top ↑</a>
        </footer>
      </main>
    </div>
  )
}

export default App
