import { FaGithub, FaExternalLinkAlt, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import './Projects.css';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Smart Turf Booking System',
      status: 'Completed',
      role: 'Project Leader & Developer',
      client: 'Titans Sports Arena',
      description: 'A comprehensive real-time turf slot booking system with secure authentication and admin panel for managing turf slots, pricing, and availability.',
      features: [
        'Real-time turf slot booking system',
        'Secure authentication with Gmail App Password, JWT, and Nodemailer',
        'Admin panel for managing turf slots, pricing, and availability',
        'User-friendly interface for customers'
      ],
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'JWT'],
      github: '#',
      demo: '#'
    },
    {
      id: 2,
      title: 'Personal Portfolio Website',
      status: 'In Progress',
      role: 'Developer',
      description: 'A responsive personal portfolio website built using React to showcase my skills, projects, and professional profile. The project follows a component-based architecture with clean folder structure and reusable UI components.',
      features: [
        'Component-based architecture',
        'Responsive design for all devices',
        'Clean and modern UI',
        'Smooth navigation and animations'
      ],
      technologies: ['React', 'JavaScript', 'Vite', 'HTML', 'CSS'],
      github: 'https://github.com/Adi-keshav',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span className={`status-badge ${project.status === 'Completed' ? 'completed' : 'in-progress'}`}>
                    {project.status === 'Completed' ? <FaCheckCircle /> : <FaSpinner />}
                    {project.status}
                  </span>
                </div>
                <p className="project-role">{project.role}</p>
                {project.client && <p className="project-client">Client: {project.client}</p>}
              </div>

              <div className="project-body">
                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-tech">
                  <h4>Technologies:</h4>
                  <div className="tech-tags">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="project-footer">
                {project.github !== '#' && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
                {project.demo !== '#' && (
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="more-projects">
          <p>More projects coming soon...</p>
          <a 
            href="https://github.com/Adi-keshav" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-primary"
          >
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
