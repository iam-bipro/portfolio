import ProfileImage from "@/components/sections/ProfileImage";

const services = [
  { icon: "⌘", title: <>Web<br />Development</> },
  { icon: "✳", title: <>AI &amp;<br />Machine Learning</> },
  { icon: "☁", title: <>Cloud Solutions</> },
  { icon: "✧", title: <>Innovative<br />Solutions</> },
];

function GithubIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.52 0-1.22.44-2.22 1.15-3-.12-.29-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.67.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.09 5.51.4.35.76 1.03.76 2.08V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" /></svg>;
}

function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 3.3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9h3.8v11.7H3.3V9Zm6.2 0h3.6v1.6h.1a4 4 0 0 1 3.6-2c3.9 0 4.6 2.5 4.6 5.7v6.4h-3.8V15c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.8H9.5V9Z" /></svg>;
}

function MailIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.1L4.7 7h14.6L12 12.1Zm-8 4.8 5.1-4.2L12 14.5l2.9-1.8 5.1 4.2V8.6l-7.5 5a1 1 0 0 1-1.1 0l-7.4-5v8.3Z" /></svg>;
}

export default function HomePage() {
  return (
    <main className="landing" id="home">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Bipradip Nandy home">BN<span>.</span></a>
        <nav aria-label="Main navigation">
          <a className="active" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#stack">Tech Stack</a>
          <a href="#recommendations">Recommendations</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero-grid" aria-labelledby="hero-title">
        <div className="hero-copy" id="about">
          <p className="hello"><span aria-hidden="true">👋</span> Hello, I’m</p>
          <h1 id="hero-title">Bipradip <span>Nandy</span><i aria-hidden="true" /></h1>
          <p className="roles">Developer <b>·</b> Student <b>·</b> Explorer</p>
          <p className="intro">I build modern web applications, explore new technologies, and turn ideas into reality. Passionate about coding, AI and creating impactful solutions.</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects"><span aria-hidden="true">&lt;/&gt;</span> Explore My Work <span aria-hidden="true">→</span></a>
            <a className="button button-outline" href="/documents/resume.pdf" download><span aria-hidden="true">↓</span> Download Resume</a>
          </div>

          <h2 className="offer-heading">What I can offer:</h2>
          <div className="service-grid">
            {services.map((service, index) => (
              <div className="service-card" key={index}>
                <span className="service-icon" aria-hidden="true">{service.icon}</span>
                <span>{service.title}</span>
              </div>
            ))}
          </div>

          <div className="social-row" id="social">
            <a className="social-link" href="https://github.com/" aria-label="GitHub"><GithubIcon /></a>
            <a className="social-link" href="https://linkedin.com/" aria-label="LinkedIn"><LinkedInIcon /></a>
            <a className="social-link" href="mailto:hello@example.com" aria-label="Email"><MailIcon /></a>
            <span className="social-divider" aria-hidden="true" />
            <a className="connect-link" href="mailto:hello@example.com">Let’s connect! <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div className="hero-visual"><ProfileImage /></div>
      </section>

      <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <p className="section-kicker">Selected work</p>
          <h2 id="projects-title">Featured Projects</h2>
          <p>A few projects I’m building and exploring. Replace these cards with your live work and repositories.</p>
        </div>
        <div className="project-grid">
          {[
            { number: "01", title: "Project One", type: "Web application", tone: "project-art-blue", tags: ["Next.js", "TypeScript", "UI/UX"] },
            { number: "02", title: "Project Two", type: "AI & machine learning", tone: "project-art-violet", tags: ["Python", "AI", "API"] },
            { number: "03", title: "Project Three", type: "Cloud solution", tone: "project-art-mint", tags: ["Cloud", "Automation", "DevOps"] },
          ].map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-art ${project.tone}`} aria-hidden="true"><span>{project.number}</span><i /></div>
              <div className="project-card-body">
                <p className="card-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="placeholder-copy">Add a short description of the problem, your approach, and the result.</p>
                <div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                <a className="text-link" href="#case-study">View case study <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section video-section" id="intro-video" aria-labelledby="video-title">
        <div className="section-heading">
          <p className="section-kicker">A quick hello</p>
          <h2 id="video-title">Introduction Video</h2>
          <p>Give visitors a short introduction to you, your interests, and the work you enjoy doing.</p>
        </div>
        <div className="video-placeholder">
          <div className="video-mark" aria-hidden="true">BN<span>.</span></div>
          <p className="video-title">Your introduction video goes here</p>
          <p className="video-help">Add your video as <code>frontend/public/videos/introduction.mp4</code> to replace this placeholder.</p>
        </div>
      </section>

      <section className="content-section stack-section" id="stack" aria-labelledby="stack-title">
        <div className="section-heading">
          <p className="section-kicker">Tools I work with</p>
          <h2 id="stack-title">Technology Stack</h2>
          <p>A growing toolkit for turning ideas into useful products.</p>
        </div>
        <div className="tech-grid">
          {[
            ["Frontend", "React", "Next.js", "TypeScript", "Tailwind CSS"],
            ["Backend", "Python", "FastAPI", "Node.js", "REST APIs"],
            ["Data & AI", "Machine Learning", "SQL", "Data Analysis", "Generative AI"],
            ["Tools & Cloud", "Git", "Docker", "AWS", "Linux"],
          ].map(([group, ...items]) => (
            <article className="tech-card" key={group}>
              <span className="tech-symbol" aria-hidden="true">{group === "Frontend" ? "◈" : group === "Backend" ? "⌘" : group === "Data & AI" ? "✳" : "☁"}</span>
              <h3>{group}</h3>
              <div className="tag-row">{items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section recommendations-section" id="recommendations" aria-labelledby="recommendations-title">
        <div className="section-heading">
          <p className="section-kicker">Kind words</p>
          <h2 id="recommendations-title">Recommendations</h2>
          <p>Feedback from people I’ve had the chance to learn and work with.</p>
        </div>
        <div className="recommendation-empty">
          <span aria-hidden="true">“</span>
          <p>Add a recommendation here with the person’s permission, along with their name and role.</p>
          <small>Recommendation placeholder</small>
        </div>
      </section>

      <section className="content-section case-section" id="case-study" aria-labelledby="case-title">
        <div className="case-layout">
          <div className="case-copy">
            <p className="section-kicker">Behind the build</p>
            <h2 id="case-title">Project Case Study</h2>
            <p className="case-lead">Show how you turn a challenge into a considered, working solution.</p>
            <div className="case-detail"><span>01</span><div><h3>The challenge</h3><p>Describe the user need or problem your project set out to solve.</p></div></div>
            <div className="case-detail"><span>02</span><div><h3>The approach</h3><p>Explain your process, key decisions, and the tools you chose.</p></div></div>
            <div className="case-detail"><span>03</span><div><h3>The outcome</h3><p>Share the result, what you learned, and what you would improve next.</p></div></div>
          </div>
          <div className="case-visual" aria-hidden="true"><div className="case-window"><div className="window-dots"><i /><i /><i /></div><div className="window-line line-long" /><div className="window-line" /><div className="window-block" /><div className="window-line line-short" /></div><span className="case-orbit case-orbit-one" /><span className="case-orbit case-orbit-two" /></div>
        </div>
      </section>

      <section className="content-section hackathon-section" id="hackathons" aria-labelledby="hackathons-title">
        <div className="section-heading">
          <p className="section-kicker">Build, learn, share</p>
          <h2 id="hackathons-title">Hackathon Gallery</h2>
          <p>Capture the teams, prototypes, and lessons from your hackathon experiences.</p>
        </div>
        <div className="hackathon-grid">
          {["Teamwork", "The build", "Demo day"].map((label, index) => (
            <article className={`hack-card hack-card-${index + 1}`} key={label}>
              <div className="hack-art" aria-hidden="true"><span>0{index + 1}</span><i /></div>
              <div className="hack-caption"><div><h3>{label}</h3><p>Add event name · year</p></div><span aria-hidden="true">↗</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section social-section" aria-labelledby="social-title">
        <div className="section-heading">
          <p className="section-kicker">Around the web</p>
          <h2 id="social-title">Social Links</h2>
          <p>Find me online and follow along with what I’m making.</p>
        </div>
        <div className="social-cards">
          <a href="https://github.com/" className="social-card"><span className="social-card-icon"><GithubIcon /></span><span><strong>GitHub</strong><small>Add your profile URL</small></span><b aria-hidden="true">↗</b></a>
          <a href="https://linkedin.com/" className="social-card"><span className="social-card-icon"><LinkedInIcon /></span><span><strong>LinkedIn</strong><small>Add your profile URL</small></span><b aria-hidden="true">↗</b></a>
          <a href="mailto:hello@example.com" className="social-card"><span className="social-card-icon"><MailIcon /></span><span><strong>Email</strong><small>Replace with your email</small></span><b aria-hidden="true">↗</b></a>
        </div>
      </section>

      <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-panel">
          <div><p className="section-kicker">Have an idea?</p><h2 id="contact-title">Let’s make something meaningful.</h2><p>Have a project, opportunity, or question? I’d be glad to hear from you.</p></div>
          <a className="button button-primary" href="mailto:hello@example.com">Get in touch <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#home">BN<span>.</span></a>
        <p>Designed and built by Bipradip Nandy</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
      <div className="bottom-wave" aria-hidden="true" />
    </main>
  );
}
