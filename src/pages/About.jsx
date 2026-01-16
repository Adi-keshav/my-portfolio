import { FaGraduationCap, FaCode, FaDatabase, FaTools } from 'react-icons/fa';
import './About.css';

function About() {
  const skills = {
    frontend: ['HTML', 'CSS', 'JavaScript', 'React (Learning)'],
    backend: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Nodemailer'],
    database: ['MongoDB', 'MongoDB Atlas', 'MySQL'],
    tools: ['Git', 'GitHub', 'Postman', 'VS Code', 'Eclipse IDE']
  };

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'D Y Patil Agriculture and Technical University',
      location: 'Talsande, India',
      duration: 'Aug 2021 – July 2024',
      grade: '8.00 CGPA'
    },
    {
      degree: 'HSC XII',
      institution: 'Dewale Vidyalay Jr. College',
      location: 'Dewale, India',
      duration: 'July 2018 – Feb 2019',
      grade: '58.46%'
    },
    {
      degree: 'SSC X',
      institution: 'Shree Shambhu Mahadev MV',
      location: 'Salshi, India',
      duration: 'June 2016 – March 2017',
      grade: '78.60%'
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-description">
              I am a BCA graduate and final-year MCA student with a strong interest in 
              full-stack web development. I enjoy building real-world web applications 
              using modern technologies and continuously improving my problem-solving skills.
            </p>
            <p className="about-description">
              As a fresher, I am eager to contribute to innovative teams and grow as a developer. 
              I'm currently focusing on mastering React and building projects that demonstrate 
              my skills to potential employers.
            </p>
          </div>

          <div className="skills-section">
            <h3 className="subsection-title">
              <FaCode /> Technical Skills
            </h3>
            
            <div className="skills-grid">
              <div className="skill-category">
                <h4>Frontend</h4>
                <div className="skill-tags">
                  {skills.frontend.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="skill-category">
                <h4>Backend</h4>
                <div className="skill-tags">
                  {skills.backend.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="skill-category">
                <h4>
                  <FaDatabase /> Databases
                </h4>
                <div className="skill-tags">
                  {skills.database.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="skill-category">
                <h4>
                  <FaTools /> Tools
                </h4>
                <div className="skill-tags">
                  {skills.tools.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="education-section">
            <h3 className="subsection-title">
              <FaGraduationCap /> Education
            </h3>
            
            <div className="education-timeline">
              {education.map((edu, index) => (
                <div key={index} className="education-item">
                  <div className="education-marker"></div>
                  <div className="education-content">
                    <h4>{edu.degree}</h4>
                    <p className="institution">{edu.institution}</p>
                    <p className="location">{edu.location}</p>
                    <div className="education-footer">
                      <span className="duration">{edu.duration}</span>
                      <span className="grade">{edu.grade}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
