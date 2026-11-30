
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  // Resume open + download
  const handleResumeClick = (event) => {
    event.preventDefault();

    handleNavClick();

    const resumeUrl = "/uday_pratap_singh_resume.pdf";

    // Open resume in a new tab
    window.open(resumeUrl, "_blank", "noopener,noreferrer");

    // Download resume
    const link = document.createElement("a");
    link.href = "/uday_pratap_singh_resume.pdf";
    link.setAttribute("download", "Resume.pdf");

    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <a href="#home" className="navbar-logo">
          <img
            src="/ups_logo.png"
            alt="Uday Pratap Singh Logo"
          />
        </a>

        <nav className={`navbar-nav ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar-link"
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}

          <a
            href="/uday_pratap_singh_resume.pdf"
            className="navbar-resume"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleResumeClick}
          >
            Resume ↗
          </a>
        </nav>

        <button
          type="button"
          className={`navbar-menu ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
