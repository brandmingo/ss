import React, { useState } from 'react';
import { Sparkle } from 'lucide-react';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Service list from your sitemap notebook
  const services = [
    { name: "Parents", slug: "parents" },
    { name: "Founders", slug: "founders" },
    { name: "Executives", slug: "executives" },
    { name: "Bureaucrats & Diplomats", slug: "bureaucrats" },
    { name: "Keynote Speakers", slug: "keynote" },
    { name: "Doctors", slug: "doctors" },
    { name: "Content Creators", slug: "content-creators" }
  ];

  return (
    <nav className="pill-nav-wrapper">
      <div className="pill-nav container">
        
        {/* Left Links */}
        <div className="nav-left">
          <a href="#about" className="nav-link">About Us</a>
          
          <div 
            className="nav-dropdown"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <a href="#services" className="nav-link">
              Services <span className="dropdown-arrow">▾</span>
            </a>
            
            {isDropdownOpen && (
              <div className="dropdown-menu">
                {services.map((service) => (
                  <a key={service.slug} href={`#${service.slug}`}>
                    {service.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center Branding */}
        <div className="nav-center">
          <Sparkle size={18} className="nav-star" fill="currentColor" />
          Stage & Spotlight
        </div>

        {/* Right Links */}
        <div className="nav-right">
          <a href="#process" className="nav-link">Process</a>
          <a href="#apply" className="nav-link">Apply</a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;