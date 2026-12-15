import React from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, BrainCircuit, Database, Palette, Play, GraduationCap,
  ExternalLink, Sparkles
} from "lucide-react";

const githubUrl = "https://github.com/SAHIL3612";

const skills = [
  { name: "HTML & CSS", detail: "Responsive web foundations", icon: Code2 },
  { name: "JavaScript", detail: "Interactive web experiences", icon: Code2 },
  { name: "React.js", detail: "Component-based interfaces", icon: Palette },
  { name: "Python", detail: "Programming & problem solving", icon: BrainCircuit },
  { name: "Databases", detail: "Data storage fundamentals", icon: Database },
  { name: "Exploring AI", detail: "Learning emerging technologies", icon: Sparkles },
];

const projects = [
  {
    number: "01",
    title: "Project showcase coming soon",
    type: "PROJECT SLOT",
    description: "A space for a project you're proud of. Add a short explanation, the tools you used, and a live demo or repository link.",
    stack: ["Your tech stack", "Add details"],
    link: ""
  },
  {
    number: "02",
    title: "Build something meaningful",
    type: "PROJECT SLOT",
    description: "Use this card to highlight a full-stack application, analytics project, or another practical solution.",
    stack: ["Your tech stack", "Add details"],
    link: ""
  },
  {
    number: "03",
    title: "Your next big idea",
    type: "COMING SOON",
    description: "Your portfolio can grow with you. Replace this placeholder whenever you complete your next project.",
    stack: ["In progress"],
    link: ""
  },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"]
  ];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Sahil Akhade home">
          <span className="brand-mark">SA</span><span>SAHIL<span className="gold">.</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> PERSONAL PORTFOLIO</div>
            <p className="hello">Hello, I'm</p>
            <h1>Sahil<br/><span>Akhade<span className="gold">.</span></span></h1>
            <p className="tagline">Student <i/> Developer <i/> Tech Enthusiast</p>
            <p className="hero-description">
              A BCA student curious about technology and driven to turn ideas into useful digital experiences.
              I'm learning, building, and growing one project at a time.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-outline" href="#about">Get to know me</a>
            </div>
            <div className="hero-social">
              <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
              <span className="social-note">Find me on GitHub</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-orbit orbit-a"/>
              <div className="portrait-orbit orbit-b"/>
              <div className="portrait-placeholder">
                <div className="avatar-symbol">SA</div>
                <span>YOUR PHOTO</span>
                <small>Portrait coming soon</small>
              </div>
              <div className="photo-corner corner-tl"/>
              <div className="photo-corner corner-br"/>
            </div>
            <div className="floating-card">
              <span className="floating-icon"><GraduationCap size={18}/></span>
              <div><strong>BCA Student</strong><small>Computer Science / IT</small></div>
            </div>
            <div className="hero-stamp"><span>CURIOUS</span><b>BY<br/>NATURE</b><span>CREATING WITH PURPOSE</span></div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>LEARN</span><b>✳</b><span>BUILD</span><b>✳</b><span>IMPROVE</span><b>✳</b><span>REPEAT</span>
          </div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading">
            <span className="section-kicker">01 / ABOUT ME</span>
            <h2>Building my path<br/>in <span className="gold">technology.</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-lead">
              <span className="quote-mark">“</span>
              <p>I'm at the beginning of an exciting journey in technology — eager to learn, experiment, and create things that make a difference.</p>
            </div>
            <div className="about-details">
              <p>I'm Sahil Akhade, a Bachelor of Computer Applications (BCA) student with an interest in software development, web technologies, data, and artificial intelligence.</p>
              <p>This portfolio is my digital space to share what I'm learning, the projects I build, and the progress I make along the way.</p>
              <div className="detail-row"><span>EDUCATION</span><strong>Bachelor of Computer Applications (BCA)</strong></div>
              <div className="detail-row"><span>AREA</span><strong>Computer Science / IT</strong></div>
              <div className="detail-row"><span>FOCUS</span><strong>Development · Data · Emerging Tech</strong></div>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-wrap">
            <div className="section-heading heading-row">
              <div><span className="section-kicker">02 / MY TOOLKIT</span><h2>Skills I'm <span className="gold">growing.</span></h2></div>
              <p className="heading-note">A snapshot of the technologies and areas I'm exploring. This list will evolve as I learn.</p>
            </div>
            <div className="skills-grid">
              {skills.map(({name, detail, icon: Icon}, index) => (
                <article className="skill-card" key={name}>
                  <div className="skill-top"><span>0{index + 1}</span><Icon size={22}/></div>
                  <h3>{name}</h3><p>{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="projects">
          <div className="section-heading heading-row">
            <div><span className="section-kicker">03 / SELECTED WORK</span><h2>Ideas into <span className="gold">projects.</span></h2></div>
            <a className="text-link" href={githubUrl} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16}/></a>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-meta"><span>{project.number} / {project.type}</span><Code2 size={19}/></div>
                <div className="project-art"><div className="art-lines"/><span>SA<span className="gold">.</span></span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="stack-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                {project.link ? <a className="project-link" href={project.link}>View project <ExternalLink size={14}/></a> : <span className="project-coming">Add your project details here</span>}
              </article>
            ))}
          </div>
        </section>

        <section className="video-section">
          <div className="section-wrap video-inner">
            <div>
              <span className="section-kicker">04 / A LITTLE MORE PERSONAL</span>
              <h2>My story, in<br/><span className="gold">my own words.</span></h2>
              <p>A short introduction video will live here soon. Until then, explore my profile and projects.</p>
            </div>
            <div className="video-placeholder">
              <div className="play-circle"><Play size={25} fill="currentColor"/></div>
              <span>INTRODUCTION VIDEO</span>
              <small>COMING SOON</small>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <span className="section-kicker">05 / SAY HELLO</span>
          <h2>Have an idea?<br/><span className="gold">Let's connect.</span></h2>
          <p>I'm always interested in learning, collaborating, and connecting with people who love building things.</p>
          <div className="contact-actions">
            <a className="button button-gold" href={githubUrl} target="_blank" rel="noreferrer"><Github size={17}/> GitHub profile <ArrowUpRight size={16}/></a>
            <span className="button button-outline button-disabled" aria-disabled="true"><Linkedin size={17}/> LinkedIn profile coming soon</span>
          </div>
          <div className="contact-note"><Mail size={16}/> Add your preferred email address here when you're ready to publish.</div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">SA</span><span>SAHIL<span className="gold">.</span></span></a>
        <span>Designed to grow with the journey.</span>
        <span>© {new Date().getFullYear()} Sahil Akhade</span>
      </footer>
    </div>
  );
}

export default App;
