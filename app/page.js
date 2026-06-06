"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

// Projects Data
const projects = [
  {
    id: 1,
    title: "Co-Mess Hub - Smart Mess App",
    tagline: "A smart mess ecosystem for students and caterers to view menus and automatically generate feedback.",
    category: "fullstack",
    image: "/assets/mess1.png",
    images: ["/assets/mess1.png", "/assets/mess2.png", "/assets/mess3.png"],
    tags: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    liveLink: "https://smartmess-eta.vercel.app",
    repoLink: "https://github.com/arunavo2006chattoraj-dev/mess-management-system",
    description: "Co-Mess Hub is a smart mess management application designed to streamline student dining. Students can view weekly timetables, rate individual meals, and submit quality audits. Caterers access a comprehensive dashboard showing average feedback scores, hygiene ratings, operational status, and real-time review analytics. The app automatically compiles student reviews to generate urgent attention reports for the kitchen staff.",
    role: "Full Stack Developer",
    timeline: "3 Weeks",
    solution: "Auto feedback summaries & KPI tracking",
    learning: "Database indexing & user role control"
  },
  {
    id: 2,
    title: "Local Issue Reporter - Civic Hazards Portal",
    tagline: "A community platform for citizens to report local hazards, track civic progress, and volunteer.",
    category: "fullstack",
    image: "/assets/civic1.png",
    images: ["/assets/civic1.png", "/assets/civic2.png", "/assets/civic3.png"],
    tags: ["React", "Node.js", "Express", "MongoDB", "Leaflet.js"],
    liveLink: "https://community-connect-indol-eight.vercel.app",
    repoLink: "https://github.com/arunavo2006chattoraj-dev/community_connect",
    description: "Local Issue Reporter (Growth4Life) is a civic engagement platform. Citizens can file municipal complaints, drop interactive coordinate pins on a vector district map, audit live public resolutions, track reputation points and volunteer gig milestone badges. The app bridges community volunteers, NGOs, and local administrations to collaborate and co-create an inclusive district.",
    role: "Full Stack Engineer",
    timeline: "3 Weeks",
    solution: "Map-based geo-pinning & reputation tracking",
    learning: "Handling concurrent database reports & session control"
  },
  {
    id: 3,
    title: "AegisHealth - Smart Healthcare System",
    tagline: "A clinical AI telehealth platform for real-time doctor consultations and secure vital tracking.",
    category: "fullstack",
    image: "/assets/health1.png",
    images: ["/assets/health1.png", "/assets/health2.png"],
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Clinical AI"],
    liveLink: "https://smart-healthcare-ivory.vercel.app",
    repoLink: "https://github.com/arunavo2006chattoraj-dev/smart_healthcare",
    description: "AegisHealth is a clinical AI-powered telemedicine platform. Patients can view live vital statistics, query the AI medical assistant, search for specialist doctors, and book real-time video consultations. Features a secure, encrypted HIPAA-compliant database structure, real-time doctor availability check-in slots, and clinical dashboard analytics.",
    role: "Full Stack Developer",
    timeline: "3 Weeks",
    solution: "Encrypted HIPAA-compliant API gateway & slot booking",
    learning: "Socket-based real-time doctor check-in & encryption protocols"
  }
];

export default function Home() {
  // Portal Landing State
  const [portalOpen, setPortalOpen] = useState(true);
  
  // Theme & Menu States
  const [theme, setTheme] = useState("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Typing state
  // Projects filtering states
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  
  useEffect(() => {
    setActiveImageIdx(0);
  }, [selectedProject]);
  

  
  // Active nav link based on scroll
  const [activeSection, setActiveSection] = useState("home");



  // Theme configuration on load
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // Header scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Active section calculation
      const sections = ["home", "about", "projects", "contact"];
      let currentSec = "home";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 150;
          const height = el.clientHeight;
          if (window.scrollY >= top && window.scrollY < top + height) {
            currentSec = section;
          }
        }
      }
      setActiveSection(currentSec);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll reveal using Intersection Observer (fires when portal opens)
  useEffect(() => {
    if (portalOpen) return;
    
    const reveals = document.querySelectorAll(".reveal");
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    reveals.forEach(el => observer.observe(el));
    
    // Immediate activation for elements that are already visible in viewport
    const triggerVisible = setTimeout(() => {
      reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add("active");
          observer.unobserve(el);
        }
      });
    }, 100);

    return () => {
      observer.disconnect();
      clearTimeout(triggerVisible);
    };
  }, [portalOpen]);

  // Keyboard shortcut for modal exit
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);



  const handleOpenPortal = () => {
    setPortalOpen(false);
    // Smooth scroll page to top
    window.scrollTo({ top: 0 });
  };

  // Filtered projects
  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <>
      {/* 1. Space Portal Gate Overlay (Matches Reference Design) */}
      <div className={`portal-overlay ${!portalOpen ? "closed" : ""}`}>
        <div className="stars-overlay"></div>
        <div className="meteor-shower meteor-1"></div>
        <div className="meteor-shower meteor-2"></div>
        <div className="meteor-shower meteor-3"></div>

        {/* Top HUD Line */}
        <div className="hud-header">
          <div className="hud-line-row">
            <div className="hud-box"></div>
            <span className="hud-text">A MESSAGE FROM EARTH</span>
          </div>
        </div>

        {/* Central Space Heading */}
        <div className="portal-title-wrapper">
          <h1 className="portal-title">HELLO FELLOW GALAXY MEMBER</h1>
          <div className="hud-line-row" style={{ margin: "16px auto 32px", maxWidth: "600px" }}>
            <span className="hud-text">A MESSAGE FROM EARTH</span>
            <div className="hud-box"></div>
          </div>
          <h2 className="portal-subtitle">WELCOME TO THE PORTFOLIO</h2>
        </div>

        {/* Click to Open target locator button */}
        <div className="portal-trigger-container" style={{ marginBottom: "12vh" }}>
          <button className="hud-button" onClick={handleOpenPortal}>
            <span className="hud-corner c-tl"></span>
            <span className="hud-corner c-tr"></span>
            <span className="hud-corner c-bl"></span>
            <span className="hud-corner c-br"></span>
            CLICK TO OPEN
          </button>
        </div>
      </div>

      {/* 2. Main Portfolio Site Layout */}
      <div className={`main-portfolio-content ${!portalOpen ? "visible" : ""}`}>
        {/* Navigation Bar */}
        <header className={`header ${scrolled ? "scrolled" : ""}`}>
          <div className="container nav-wrapper">
            <a href="#home" className="logo" onClick={() => setActiveSection("home")}>
              <i className="fa-solid fa-terminal"></i> Arunavo.dev
            </a>
            
            <nav>
              <ul className={`nav-links ${mobileMenuOpen ? "active" : ""}`}>
                <li>
                  <a 
                    href="#home" 
                    className={`nav-link ${activeSection === "home" ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a 
                    href="#about" 
                    className={`nav-link ${activeSection === "about" ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a 
                    href="#projects" 
                    className={`nav-link ${activeSection === "projects" ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a 
                    href="#contact" 
                    className={`nav-link ${activeSection === "contact" ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
            
            <div className="controls-wrapper">
              <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle light/dark mode">
                <i className={`fa-solid ${theme === "light" ? "fa-sun" : "fa-moon"}`}></i>
              </button>
              <button 
                className="mobile-menu-btn" 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation drawer"
              >
                <i className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"}`}></i>
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="section hero" id="home">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="hero-subtitle">Available for Internships</div>
              <h1 className="hero-title">
                Hi, I am <span className="gradient-text">Arunavo</span>
              </h1>
              <div className="hero-typewriter">
                I am a <span className="gradient-text">Web Designer</span>
              </div>
              <p className="hero-desc">
                A passionate developer specializing in building modern web applications, interactive user interfaces, and smart database-driven software.
              </p>
              <div className="hero-ctas">
                <a href="#projects" className="btn btn-primary">
                  View Work <i className="fa-solid fa-arrow-down"></i>
                </a>
                <a href="#contact" className="btn btn-secondary">
                  Get in Touch <i className="fa-solid fa-envelope"></i>
                </a>
              </div>
            </div>
            
            <div className="hero-visual">
              <div className="space-panel space-hud-card">
                <div className="card-top">
                  <div className="card-dots">
                    <span className="dot dot-1"></span>
                    <span className="dot dot-2"></span>
                    <span className="dot dot-3"></span>
                  </div>
                  <span className="card-badge">Developer Console</span>
                </div>
                <div className="card-mid">
                  <div className="card-title">Constantly learning &amp; coding new ideas.</div>
                  <div className="card-code">const developer = &#123; status: &quot;Seeking Internship&quot;, skills: [&quot;React&quot;, &quot;Node&quot;, &quot;Python&quot;] &#125;</div>
                </div>
                <div className="card-bottom">
                  <div className="card-status">
                    <span className="status-pulse"></span> Active Now
                  </div>
                  <div className="card-avatar">A</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section container reveal" id="about">
          <div className="section-header-bar">
            <h2>ABOUT</h2>
            <p>Know More About Me</p>
          </div>
          
          <div className="about-grid">
            {/* Left Column */}
            <div className="about-info" style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              <div className="personal-info-card">
                <div className="info-item">
                  <span className="info-label">Your Name</span>
                  <span className="info-value">Arunavo Chattoraj</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Title</span>
                  <span className="info-value">Web Designer</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Website</span>
                  <span className="info-value">arunavo.dev</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email</span>
                  <a href="mailto:arunavo2006chattoraj@gmail.com" className="info-value" style={{ color: "var(--neon-cyan)" }}>arunavo2006chattoraj@gmail.com</a>
                </div>
                <div className="info-item">
                  <span className="info-label">Phone Number</span>
                  <span className="info-value">+91 8436096707</span>
                </div>
              </div>

              <div style={{ width: "100%" }}>
                <table className="space-table">
                  <thead>
                    <tr>
                      <th>Skill</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Python</td></tr>
                    <tr><td>Java</td></tr>
                    <tr><td>C</td></tr>
                    <tr><td>HTML, CSS and JS</td></tr>
                    <tr><td>React</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Right Column */}
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              <div style={{ borderRadius: "var(--border-radius-md)", overflow: "hidden", border: "1px solid var(--panel-border)" }}>
                <Image 
                  src="/assets/about_workspace.png" 
                  alt="Workspace desk illustration" 
                  className="project-img" 
                  width={600} 
                  height={400} 
                  style={{ width: "100%", height: "auto" }}
                />
              </div>


            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="section container reveal" id="projects">
          <div className="section-header-bar">
            <h2>PORTFOLIO</h2>
            <p>Check Out Some of My Works.</p>
          </div>

          <div className="projects-header" style={{ justifyContent: "flex-end" }}>
            <div className="filter-tabs">
              <button 
                className={`filter-tab ${activeFilter === "all" ? "active" : ""}`}
                onClick={() => setActiveFilter("all")}
              >
                All
              </button>
              <button 
                className={`filter-tab ${activeFilter === "fullstack" ? "active" : ""}`}
                onClick={() => setActiveFilter("fullstack")}
              >
                Full Stack
              </button>
              <button 
                className={`filter-tab ${activeFilter === "frontend" ? "active" : ""}`}
                onClick={() => setActiveFilter("frontend")}
              >
                Frontend
              </button>
              <button 
                className={`filter-tab ${activeFilter === "ai-data" ? "active" : ""}`}
                onClick={() => setActiveFilter("ai-data")}
              >
                AI &amp; Data
              </button>
            </div>
          </div>
          
          <div className="projects-list-stack">
            {filteredProjects.map((project, idx) => (
              <div key={project.id} className="project-list-row space-panel">
                <div className="project-list-img-wrapper">
                  <Image 
                    src={project.image} 
                    alt={`${project.title} screenshot`}
                    className="project-img"
                    width={500}
                    height={300}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="project-list-content">
                  <div className="project-field">
                    <span className="project-field-label">Project Name {idx + 1}</span>
                    <span className="project-field-val">{project.title.split(" - ")[0]}</span>
                  </div>
                  <div className="project-field">
                    <span className="project-field-label">Project Type {idx + 1}</span>
                    <span className="project-field-val type">
                      {project.category === "fullstack" ? "Full Stack Application" : project.category === "frontend" ? "Frontend Interface" : "AI & Data Application"}
                    </span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginTop: "4px" }}>
                      {project.tagline}
                    </span>
                  </div>
                  <div className="project-list-actions">
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => setSelectedProject(project)}
                    >
                      Learn More <i className="fa-solid fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>



        {/* Contact Section */}
        <section className="section container reveal" id="contact">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-grid" style={{ gridTemplateColumns: "1fr", maxWidth: "600px", margin: "0 auto" }}>
            <div className="contact-info">
              <h3 className="contact-intro-title">Let's build something amazing together.</h3>
              <p className="contact-desc">
                I am actively seeking software engineering internships. If you have an opening or a project you want to discuss, feel free to reach out. I will get back to you as soon as possible!
              </p>
              
              <div className="contact-methods">
                <div className="space-panel contact-method-card">
                  <div className="method-icon"><i className="fa-solid fa-envelope"></i></div>
                  <div className="method-details">
                    <span className="method-label">Email Me</span>
                    <a href="mailto:arunavo2006chattoraj@gmail.com" className="method-value">arunavo2006chattoraj@gmail.com</a>
                  </div>
                </div>
                
                 <div className="space-panel contact-method-card">
                  <div className="method-icon"><i className="fa-brands fa-linkedin-in"></i></div>
                  <div className="method-details">
                    <span className="method-label">LinkedIn</span>
                    <a href="https://www.linkedin.com/in/arunavo-chattoraj-07960a332/" target="_blank" rel="noopener noreferrer" className="method-value">linkedin.com/in/arunavo-chattoraj-07960a332/</a>
                  </div>
                </div>
                
                <div className="space-panel contact-method-card">
                  <div className="method-icon"><i className="fa-brands fa-github"></i></div>
                  <div className="method-details">
                    <span className="method-label">GitHub Profiles</span>
                    <a href="https://github.com/arunavo2006chattoraj-dev" target="_blank" rel="noopener noreferrer" className="method-value">github.com/arunavo2006chattoraj-dev</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Section */}
        <footer className="footer">
          <div className="container footer-wrapper">
            <div className="footer-logo">⚡ Arunavo.dev</div>
            <div className="footer-copy">&copy; 2026 Arunavo. All rights reserved. Designed with modern aesthetics.</div>
            <div className="footer-socials">
              <a href="https://github.com/arunavo2006chattoraj-dev" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
              <a href="https://www.linkedin.com/in/arunavo-chattoraj-07960a332/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="mailto:arunavo2006chattoraj@gmail.com" className="social-link" aria-label="Email"><i className="fa-solid fa-envelope"></i></a>
            </div>
          </div>
        </footer>
      </div>

      {/* Project Details Modal */}
      <div className={`modal-overlay ${selectedProject ? "active" : ""}`} role="dialog" aria-modal="true">
        {selectedProject && (
          <div className="space-panel modal-container">
            <button 
              className="modal-close-btn" 
              onClick={() => setSelectedProject(null)}
              aria-label="Close details dialog"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            
            <div className="modal-img-wrapper">
              <Image 
                src={selectedProject.images ? selectedProject.images[activeImageIdx] : selectedProject.image} 
                alt={`${selectedProject.title} screenshot`}
                className="modal-img"
                width={800}
                height={450}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            {selectedProject.images && selectedProject.images.length > 1 && (
              <div className="modal-thumbnails-row">
                {selectedProject.images.map((img, index) => (
                  <button 
                    key={index}
                    className={`modal-thumbnail-btn ${activeImageIdx === index ? 'active' : ''}`}
                    onClick={() => setActiveImageIdx(index)}
                    style={{ overflow: "hidden", border: activeImageIdx === index ? "2px solid #0284c7" : "2px solid #cbd5e1" }}
                  >
                    <Image 
                      src={img} 
                      alt={`${selectedProject.title} thumbnail ${index + 1}`} 
                      width={90} 
                      height={56} 
                      style={{ objectFit: "cover", width: "100%", height: "100%" }}
                    />
                  </button>
                ))}
              </div>
            )}
            
            <div className="modal-content-body">
              <div className="modal-title-row">
                <h3 className="modal-title">{selectedProject.title}</h3>
                <div className="modal-actions">
                  <a href={selectedProject.liveLink} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                    Live Demo <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                  <a href={selectedProject.repoLink} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                    Codebase <i className="fa-brands fa-github"></i>
                  </a>
                </div>
              </div>
              
              <div className="modal-tags">
                {selectedProject.tags.map(tag => (
                  <span key={tag} className="modal-tag">{tag}</span>
                ))}
              </div>
              
              <div className="modal-desc">
                <h4 className="modal-desc-heading">About the Project</h4>
                <p className="modal-desc-text">{selectedProject.description}</p>
              </div>
              
              <div className="modal-specs">
                <div className="spec-item">
                  <span className="spec-label">Role</span>
                  <span className="spec-val">{selectedProject.role}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Timeline</span>
                  <span className="spec-val">{selectedProject.timeline}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Core Solution</span>
                  <span className="spec-val">{selectedProject.solution}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Key Learning</span>
                  <span className="spec-val">{selectedProject.learning}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
