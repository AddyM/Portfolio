import "./App.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

function App() {
  return (
    <div className="app">
      <div className="bg-orbit" />
      <div className="bg-orbit bg-orbit-2" />

      <main className="card">
        <h1 className="title">Under Construction</h1>
        <p className="tagline">
          I&apos;m building something awesome here.  
          Check back soon, and connect with me meanwhile 👇
        </p>

        <div className="status-pill">
          <span className="dot" />
          <span>Work in progress</span>
        </div>

        <div className="links-grid">
          <a
            href="https://github.com/AddyM"
            target="_blank"
            rel="noreferrer"
            className="link-btn"
          >
            <FaGithub />
            <span>GitHub</span>
          </a>

          <a
            href="hhttps://www.linkedin.com/in/itis-aditya-mehra/"
            target="_blank"
            rel="noreferrer"
            className="link-btn"
          >
            <FaLinkedin />
            <span>LinkedIn</span>
          </a>

          <a
            href="mailto:aditya.mehra@ieee.org"
            className="link-btn"
          >
            <FaEnvelope />
            <span>Email</span>
          </a>

          <a
            href="tel:+17706807345"
            className="link-btn"
          >
            <FaPhone />
            <span>Call</span>
          </a>
        </div>

        <footer className="footer-text">
          © {new Date().getFullYear()} • Portfolio in progress
        </footer>
      </main>
    </div>
  );
}

export default App;
