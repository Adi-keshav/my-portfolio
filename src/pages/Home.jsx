import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import './Home.css';

function Home() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="home-section">
      <div className="container">
        <div className="home-content">
          <div className="home-text">
            <p className="greeting">Hi, I'm</p>
            <h1 className="name">Aditya Patil</h1>
            <h2 className="title">
              <span className="title-primary">Frontend Developer</span>
              <span className="title-secondary">(React – Learning)</span>
            </h2>
            <h3 className="subtitle">Full Stack Developer (Fresher)</h3>
            <p className="location">📍 Kolhapur, Maharashtra, India</p>
            
            <p className="bio">
              BCA graduate and final-year MCA student passionate about building 
              real-world web applications with modern technologies.
            </p>

            <div className="home-buttons">
              <button className="btn-primary" onClick={scrollToContact}>
                Get In Touch
              </button>
              <a 
                href="https://github.com/Adi-keshav" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                View GitHub
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/Adi-keshav" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/aditya-patil-00a712267/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="mailto:patiladitya20011@gmail.com" aria-label="Email">
                <FaEnvelope />
              </a>
              <a href="tel:+918149028344" aria-label="Phone">
                <FaPhone />
              </a>
            </div>
          </div>

          <div className="home-image">
            <div className="image-placeholder">
              <div className="code-animation">
               <img src="/AdityaImage.png" alt="Aditya Patil" className="profile-image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
