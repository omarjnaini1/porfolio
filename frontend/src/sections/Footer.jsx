import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="footer-logo" href="#home">
              <span className="logo-bracket">&lt;</span>
              <span className="logo-name">Omar Jnaini</span>
              <span className="logo-bracket">/&gt;</span>
            </a>
            <p className="footer-tagline">
              Software Engineer building enterprise solutions & automations.
            </p>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#freelancing">Freelancing</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Omar Jnaini. All rights reserved.</p>
          <p className="footer-built">
            Built with Django & React — crafted with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
