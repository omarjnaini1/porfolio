import './Experience.css';

const experiences = [
  {
    title: 'Software Engineer',
    company: 'Leyton',
    period: 'Sep 2024 – Present',
    location: 'Casablanca',
    type: 'Full-time',
    description: [
      'Work simultaneously on multiple Odoo projects including Helpdesk, VM (Visite Médicale), and Galileo — a complete workflow system tracking every step from client creation and contract signing to invoicing and payment',
      'Analyze client needs and customize Odoo modules (Project, Sales, Tasks, Audit, etc.)',
      'Develop and improve Odoo modules to extend functionality and ensure performance',
      'Provide user support and fix production bugs to guarantee smooth system operation',
      'Integrate Odoo with Jira and other business systems for seamless workflow',
      'Document technical work and optimize system performance',
    ],
    tech: ['Odoo 16', 'Python', 'JavaScript', 'XML', 'CSS', 'PostgreSQL', 'MySQL', 'Jira', 'Git', 'GitLab'],
  },
  {
    title: 'End-of-Studies Internship',
    company: 'Leyton',
    period: 'Feb 2024 – Aug 2024',
    location: 'Casablanca',
    type: 'Internship',
    description: [
      'Developed and integrated Butler into the Galileo project',
      'Created automated actions, validation rules, and smart alerts for business automation',
      'Built a module for tracking and resolving client-reported incidents',
    ],
    tech: ['Odoo 16', 'Python', 'JavaScript', 'XML', 'CSS', 'PostgreSQL', 'MySQL', 'Jira', 'Git', 'GitLab'],
  },
  {
    title: 'Practical Training Internship',
    company: 'Leyton',
    period: 'Jul 2023 – Sep 2023',
    location: 'Casablanca',
    type: 'Internship',
    description: [
      'Built an analytical report for managing partners based on type and status',
      'Developed Kanban, list, graph, and pivot views for better data visualization',
    ],
    tech: ['Odoo 12', 'Python', 'JavaScript', 'XML', 'CSS', 'PostgreSQL', 'MySQL', 'GitLab'],
  },
  {
    title: 'Internship',
    company: 'Lambdasoft',
    period: 'Jul 2022 – Aug 2022',
    location: 'Morocco',
    type: 'Internship',
    description: [
      'Developed a web application for employee management',
      'Collaborated on architecture design and implementation with the development team',
    ],
    tech: ['Angular', 'Bootstrap', 'Spring', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Experience</span>
          <h2 className="section-title">My Professional Journey</h2>
          <p className="section-subtitle">
            From internships to full-time roles, building enterprise solutions
          </p>
        </div>

        <div className="timeline">
          <div className="timeline-line" />
          {experiences.map((exp, i) => (
            <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-dot">
                <div className="timeline-dot-inner" />
              </div>
              <div className="timeline-card glass-card">
                <div className="timeline-card-header">
                  <div>
                    <span className="exp-type">{exp.type}</span>
                    <h3 className="exp-title">{exp.title}</h3>
                    <p className="exp-company">{exp.company} · {exp.location}</p>
                  </div>
                  <span className="exp-period">{exp.period}</span>
                </div>
                <ul className="exp-list">
                  {exp.description.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
                <div className="exp-tech">
                  {exp.tech.map((t, j) => (
                    <span key={j} className="tech-badge">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
