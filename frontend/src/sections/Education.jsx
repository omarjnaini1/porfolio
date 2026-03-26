import './Education.css';

const education = [
  {
    degree: 'Software Engineering & Distributed Information Systems',
    school: 'ENSET Mohammedia',
    period: '2021 – 2024',
    icon: '🎓',
  },
  {
    degree: 'Preparatory Classes - MP',
    school: 'Mohammed V',
    period: '2019 – 2021',
    location: 'Casablanca',
    icon: '📐',
  },
  {
    degree: 'Mathematics Sciences B – High School Diploma',
    school: 'Baccalauréat',
    period: '2018 – 2019',
    icon: '📚',
  },
];

const languages = [
  { lang: 'Arabic', level: 'Native', pct: 100 },
  { lang: 'English', level: 'Fluent', pct: 90 },
  { lang: 'French', level: 'Fluent', pct: 90 },
];

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Education & Languages</span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            Strong foundation in mathematics, engineering, and computer science
          </p>
        </div>

        <div className="edu-grid">
          <div className="edu-cards">
            {education.map((edu, i) => (
              <div key={i} className="edu-card glass-card">
                <span className="edu-icon">{edu.icon}</span>
                <div>
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <p className="edu-school">{edu.school}</p>
                  <span className="edu-period">{edu.period}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="languages-card glass-card">
            <h3 className="lang-title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              Languages
            </h3>
            {languages.map((l, i) => (
              <div key={i} className="lang-item">
                <div className="lang-info">
                  <span className="lang-name">{l.lang}</span>
                  <span className="lang-level">{l.level}</span>
                </div>
                <div className="lang-bar">
                  <div className="lang-bar-fill" style={{ width: `${l.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
