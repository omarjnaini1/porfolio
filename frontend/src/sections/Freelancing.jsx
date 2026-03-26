import './Freelancing.css';

const services = [
  {
    platform: 'Upwork',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
        <line x1="9" y1="9" x2="9.01" y2="9"/>
        <line x1="15" y1="9" x2="15.01" y2="9"/>
      </svg>
    ),
    title: 'Freelance Developer',
    subtitle: 'Upwork',
    description: 'Helping businesses with Odoo ERP customization, module development, workflow automation, and full-stack web development projects.',
    services: ['Odoo Module Development', 'ERP Customization', 'Workflow Automation', 'Bug Fixing & Support'],
    color: '#14a800',
  },
  {
    platform: 'AI Training',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.57-3.25 3.92L12 22"/>
        <path d="M12 2a4 4 0 0 0-4 4c0 1.95 1.4 3.57 3.25 3.92"/>
        <path d="M5 10c0 2.76 3.13 5 7 5s7-2.24 7-5"/>
      </svg>
    ),
    title: 'AI Model Trainer',
    subtitle: 'AI Training Projects',
    description: 'Training AI models by testing their responses, evaluating output quality, and providing feedback to improve model accuracy and reliability.',
    services: ['Response Evaluation', 'Quality Testing', 'Model Feedback', 'Accuracy Improvement'],
    color: '#7c3aed',
  },
  {
    platform: 'Automation',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    title: 'Automation & Consulting',
    subtitle: 'Process Optimization',
    description: 'Building automation solutions for businesses — from automated workflows and smart alerts to data processing pipelines and system integrations.',
    services: ['Business Automation', 'Smart Alerts', 'System Integration', 'Process Optimization'],
    color: '#ec4899',
  },
];

export default function Freelancing() {
  return (
    <section id="freelancing" className="section freelancing">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Freelancing</span>
          <h2 className="section-title">Available for Hire</h2>
          <p className="section-subtitle">
            Providing professional services across multiple platforms and domains
          </p>
        </div>

        <div className="freelance-grid">
          {services.map((svc, i) => (
            <div key={i} className="freelance-card glass-card" style={{ '--svc-color': svc.color }}>
              <div className="freelance-icon" style={{ background: `${svc.color}15`, color: svc.color }}>
                {svc.icon}
              </div>
              <div className="freelance-badge" style={{ background: `${svc.color}15`, color: svc.color, borderColor: `${svc.color}30` }}>
                {svc.subtitle}
              </div>
              <h3 className="freelance-title">{svc.title}</h3>
              <p className="freelance-desc">{svc.description}</p>
              <div className="freelance-services">
                {svc.services.map((s, j) => (
                  <div key={j} className="freelance-service-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={svc.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
