function App() {
  return (
    <>
      <nav>
        <h2 className="logo">Pranav Krishna S P</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <h1>Hi, I'm <span>Pranav Krishna</span></h1>
        <p>Software Developer | Python | Cybersecurity | React | Full Stack Developer</p>
        <a href="#contact" className="btn">Hire Me</a>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I’m a passionate Software Developer specializing in building modern, scalable, and secure web applications. 
          My expertise lies in Python and React, with a strong focus on full-stack development and cybersecurity.
           I prioritize writing clean, maintainable code while designing applications with security-first principles such as secure authentication, data protection, and vulnerability prevention.
           I enjoy developing intuitive user interfaces alongside robust backend systems that emphasize performance, reliability, and defense against real-world threats.
        </p>
      </section>

      <section id="skills" className="section dark">
        <h2>Skills</h2>
        <div className="skills">
          <span>Java</span>
          <span>Python</span>
          <span>React</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>SQL</span>
          <span>Power BI</span>
          <span>IoT</span>
          <span>Git & GitHub</span>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="cards">

          <div className="card">
            <h3>Innovators HUB Music App</h3>
            <p>
              A modern music streaming web application built using React and Tailwind CSS.
              Designed with a responsive UI and interactive music controls.
            </p>
          </div>

          <div className="card">
            <h3>Early Prediction of Students Performance using Machine Learning  </h3>
            <p>
             It is a interactive dashboard that tells you how much mark you will get in the future exams
              by seeing your past scores and other various factors.
            </p>
          </div>

          <div className="card">
            <h3>Algenius</h3>
            <p>
              It is a ML based project that is used to detect which type of algae is present in the input.
              The input is the photo of the algae
            </p>
          </div>

          <div className="card">
            <h3>EcoBin – IoT Smart Waste System</h3>
            <p>
              An IoT-based waste segregation project that separates waste based on degradability
              and converts biodegradable waste into biogas.
            </p>
          </div>

          <div className="card">
            <h3>Scientific Calculator</h3>
            <p>
              A web-based calculator developed using HTML, CSS, and JavaScript.
              Supports both basic and advanced mathematical operations.
            </p>
          </div>

        </div>
      </section>

      <section id="contact" className="section dark">
        <h2>Contact Me</h2>
        <p>Email: pranavkrishnaa@gmail.com</p>
        <p>GitHub: https://github.com/PranavKrishna0612</p>
        <p>LinkedIn: https://www.linkedin.com/in/pranav-krishna-61ab38315/</p>
      </section>

      <footer>
        <p>©️ 2026 Pranav Krishna. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;