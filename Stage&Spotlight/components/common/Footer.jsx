import React from 'react';
import { Mic, ArrowUpRight, Linkedin, Twitter, Youtube, ArrowRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="elite-footer">
      <div className="container footer-inner">
        
        {/* Top Section: Brand & Navigation */}
        <div className="footer-top-grid">
          
          {/* Left: Brand Statement */}
          <div className="footer-brand-box">
            <div className="footer-eyebrow pill">
              <Mic size={14} /> The Final Word
            </div>
            <h2 className="footer-h2">Don't leave your <br />exit to chance.</h2>
            
            <a href="mailto:hello@stageandspotlight.com" className="huge-mail-link">
              hello@stageandspotlight.com
              <span className="mail-icon-wrap"><ArrowUpRight size={24} /></span>
            </a>
          </div>

          {/* Right: Quick Links */}
          <div className="footer-links-grid">
            <div className="footer-nav-col">
              <h4 className="footer-nav-title">Platform</h4>
              <ul className="footer-nav-list">
                <li><a href="#about">About Us <ArrowRight size={14} /></a></li>
                <li><a href="#process">The Process <ArrowRight size={14} /></a></li>
                <li><a href="#pain-points">Why Founders Fumble <ArrowRight size={14} /></a></li>
                <li><a href="#apply">Apply for Cohort <ArrowRight size={14} /></a></li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4 className="footer-nav-title">Who We Coach</h4>
              <ul className="footer-nav-list">
                <li><a href="#founders">Founders <ArrowRight size={14} /></a></li>
                <li><a href="#executives">Executives <ArrowRight size={14} /></a></li>
                <li><a href="#bureaucrats">Bureaucrats <ArrowRight size={14} /></a></li>
                <li><a href="#keynote">Keynote <ArrowRight size={14} /></a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Section: Socials & Legal */}
        <div className="footer-middle">
          <div className="social-pills">
            <a href="#" className="social-pill"><Linkedin size={16} /> LinkedIn</a>
            <a href="#" className="social-pill"><Twitter size={16} /> Twitter</a>
            <a href="#" className="social-pill"><Youtube size={16} /> YouTube</a>
          </div>
          
          <div className="legal-text">
            <span>© {currentYear} Stage & Spotlight.</span>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>

      </div>

      {/* Edge-to-Edge Typography Anchor */}
      <div className="footer-massive">
        STAGE & SPOTLIGHT
      </div>
    </footer>
  );
};

export default Footer;