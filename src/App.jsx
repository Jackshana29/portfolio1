import './App.css'

function App() {
  return (
    <div>
      <nav>
        <h2>Jackshanaa</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
<a href="#internship">Internship</a>
<a href="#education">Education</a>
<a href="#certificates">Certificates</a>
<a href="#courses">Courses</a>
<a href="#languages">Languages</a>
<a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home">
        <img
  src="/profile.png"
  alt="Jackshana Devi"
  className="profile-img"
/>
        <h1>Hi, I'm Jackshana Devi</h1>
        <h2>Computer Science Engineering Student</h2>
        <p>
          Passionate about Technology, Web Development
          and UI/UX Design.
        </p>
        <a href="#about">Explore More</a>
        <a href="/resume.pdf" download>
  Download Resume
</a>
      </section>

      <section id="about">
  <h2>About Me</h2>

  <p>
    Hello! I'm Jackshana Devi, a Computer Science
    Engineering student at Dr. N.G.P. Institute of
    Technology (2023–2027).

    I have knowledge of Java, Python, SQL, HTML and CSS.
    I'm also interested in UI/UX Design and Full Stack
    Development.

    I enjoy learning new technologies and building
    creative, user-friendly applications.
    My goal is to grow as a skilled software developer.
  </p>
</section>

<section id="skills">
  <h2>My Skills</h2>

  <div className="skills-container">
    <div className="skill-card">Java</div>
    <div className="skill-card">Python</div>
    <div className="skill-card">HTML</div>
    <div className="skill-card">CSS</div>
    <div className="skill-card">SQL</div>
    <div className="skill-card">UI/UX Design</div>
    <div className="skill-card">Git & GitHub</div>
    <div className="skill-card">Wireframing</div>
    <div className="skill-card">Prototyping</div>
    <div className="skill-card">Problem Solving</div>
  </div>
</section>

     <section id="projects">
      <section id="internship">
  <h2>Internship Experience</h2>

  <div className="project-card">
    <h3>Full Stack Development Intern</h3>
    <p>Appin Technology, Coimbatore</p>
    <span>Internship Experience</span>
  </div>
</section>

<section id="education">
  <h2>Education</h2>

  <div className="project-card">
    <h3>Dr. N.G.P. Institute of Technology</h3>
    <p>Bachelor of Engineering – Computer Science</p>
    <span>2023 – 2027</span>
  </div>

  <div className="project-card">
    <h3>Paramakudi Lions Matriculation Hr. Sec. School</h3>
    <p>12th – Biomaths</p>
    <span>76% | 2023</span>
  </div>
</section>
  <h2>My Projects</h2>

  <div className="projects-container">

    <div className="project-card">
      <h3>Third Eye for the Visually Impaired</h3>
      <p>
        An AI-driven system that detects obstacles
        and provides navigation through object
        recognition and voice guidance.
      </p>
      <span>AI | Object Recognition</span>
    </div>

    <div className="project-card">
      <h3>Smart Train Destination Alert System</h3>
      <p>
        An alert system that informs passengers
        before reaching their destination and
        helps prevent missed stops.
      </p>
      <span>Smart Alert System</span>
    </div>

    <div className="project-card">
      <h3>Real-Time Public Transport Bus Tracking System</h3>
      <p>
        A web-based platform providing real-time
        bus locations and estimated arrival times.
      </p>
      <span>Web Development</span>
    </div>

  </div>
</section>
<section id="certificates">
  <h2>My Certifications</h2>

  <div className="projects-container">
    <div className="project-card">
      <h3>NPTEL – Cloud Computing</h3>
      <p>Course Certification</p>
    </div>

    <div className="project-card">
      <h3>NPTEL – Introduction to Internet of Things</h3>
      <p>Course Certification</p>
    </div>
  </div>
</section>
<section id="languages">
  <h2>Languages</h2>
  <div className="skills-container">
    <div className="skill-card">English</div>
    <div className="skill-card">Tamil</div>
  </div>
  </section>
  <section id="courses">
  <h2>Courses & Training</h2>

  <div className="projects-container">
    <div className="project-card">
      <h3>Applied AI & ML Essentials</h3>
      <p>Vishlesan i-Hub, IIT Patna | Masai</p>
      <span>In Progress</span>
    </div>
  </div>
</section>
      <section id="contact">
        <h2>Contact Me</h2>
        <p>
  Email: <a href="mailto:shanajack18@gmail.com">
    shanajack18@gmail.com
  </a>
</p>
       <a
  href="https://github.com/Jackshana29"
  target="_blank"
  rel="noopener noreferrer"
>
  GitHub
</a>

<a
  href="https://www.linkedin.com/in/jackshana2927"
  target="_blank"
  rel="noopener noreferrer"
>
  LinkedIn
</a>
      </section>
      <footer>
  <p>© 2026 Jackshana Devi. All Rights Reserved.</p>
  <p>Designed & Developed by Jackshana ❤️</p>
</footer>
<button
  className="top-btn"
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
>
  ↑ Back to Top
</button>
    </div>
  )
}

export default App