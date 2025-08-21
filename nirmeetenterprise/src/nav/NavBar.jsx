import React from 'react';
import './NavBar.css'; // We'll define the CSS separately
import companyLogo from '../assets/homepage/CompanyNameLogoB.png';


const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={companyLogo} alt="Nirmeet Logo" className="logo" />
        
        <div className="company-name">
        </div>
      </div>

      <div className="navbar-center">
        <a href="#about">ABOUT US</a>
        <a href="#technology">OUR TECHNOLOGY</a>
        <a href="#projects">OUR PROJECTS</a>
      </div>

      <div className="navbar-right">
        <a href="#why-solar">WHY SOLAR</a>
        <a> | </a>
        <a href="#contact" className="contact-btn">CONTACT US</a>
      </div>
    </nav>
  );
};

export default NavBar;
