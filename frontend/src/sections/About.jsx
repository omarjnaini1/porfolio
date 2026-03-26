import './About.css';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Passionate About Building Solutions</h2>
          <p className="section-subtitle">
            Software Engineer with deep ERP expertise and a love for clean, efficient code
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text glass-card">
            <h3>Who I Am</h3>
            <p>
              I'm <strong>Omar Jnaini</strong>, a Software Engineer based in <strong>Casablanca, Morocco</strong>.
              With a strong background in software engineering and distributed information systems from
              <strong> ENSET Mohammedia</strong>, I specialize in building and customizing enterprise solutions.
            </p>
            <p>
              My primary expertise lies in <strong>Odoo ERP</strong> development, where I've worked on multiple
              projects ranging from helpdesk systems and medical visit tracking to complete workflow management
              solutions. I'm passionate about translating complex business needs into elegant technical solutions.
            </p>
            <p>
              Beyond my full-time role, I actively freelance on <strong>Upwork</strong>, helping businesses
              with Odoo customization, workflow automation, and software development. I also contribute to 
              <strong> AI model training</strong> by evaluating and testing model responses to improve their accuracy and reliability.
            </p>
          </div>

          <div className="about-details">
            <div className="detail-card glass-card">
              <div className="detail-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
              </div>
              <h4>ERP Specialist</h4>
              <p>Expert in Odoo development, module customization, and system integration with Jira and other business tools</p>
            </div>

            <div className="detail-card glass-card">
              <div className="detail-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6"/>
                  <polyline points="8 6 2 12 8 18"/>
                </svg>
              </div>
              <h4>Full-Stack Developer</h4>
              <p>Building web applications with Python, Django, JavaScript, Angular, and Spring Boot</p>
            </div>

            <div className="detail-card glass-card">
              <div className="detail-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
              </div>
              <h4>Automation Expert</h4>
              <p>Creating automated workflows, smart alerts, and business process optimization solutions</p>
            </div>

            <div className="detail-card glass-card">
              <div className="detail-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </div>
              <h4>Multilingual</h4>
              <p>Fluent in Arabic, English, and French — enabling effective communication across diverse teams</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
