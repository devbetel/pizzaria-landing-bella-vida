import { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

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
        <div className="logo-section">
          <span className="pizza-icon">🍕</span>
          <h1 className="logo-text">Pizzaria Bella Vida</h1>
        </div>
        
        <nav className="nav-menu">
          <a href="#home" className="nav-link">Início</a>
          <a href="#menu" className="nav-link">Menu</a>
          <a href="#sobre" className="nav-link">Sobre</a>
          <a href="#contato" className="nav-link">Contato</a>
        </nav>
        
        <button className="cta-button">
          <span>Pedir Agora</span>
          <span className="button-icon">→</span>
        </button>
      </div>
    </header>
  );
};

export default Header;