import { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo Section */}
        <div className="logo-section">
          <span className="pizza-icon">🍕</span>
          <h1 className="logo-text">Pizzaria Bella Vida</h1>
        </div>

        {/* Hamburger Button */}
        <button 
          className={`hamburger ${menuOpen ? 'open' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation Menu */}
        <nav className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link"><strong>INÍCIO</strong></a>
          <a href="#menu" className="nav-link"><strong>MENU</strong></a>
          <a href="#sobre" className="nav-link"><strong>SOBRE</strong></a>
          <a href="#contato" className="nav-link"><strong>CONTATO</strong></a>
        </nav>

        {/* Call-to-Action Button */}
        <button className="cta-button">
          <span>Pedir Agora</span>
          <span className="button-icon">→</span>
        </button>
      </div>
    </header>
  );
};

export default Header;