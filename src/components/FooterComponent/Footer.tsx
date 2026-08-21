import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content" data-aos="fade-up">
          <div className="footer-section">
            <h3 className="footer-logo">🍕 Pizzaria Bella Vida</h3>
            <p className="footer-text">
              A melhor pizza da cidade desde 2009. Tradição italiana com sabor brasileiro.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">💬</a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Links Rápidos</h4>
            <ul className="footer-links">
              <li><a href="#home">Início</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Horários</h4>
            <p className="footer-text">Segunda - Domingo</p>
            <p className="footer-text">18:00 - 23:00</p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Newsletter</h4>
            <p className="footer-text">Receba nossas promoções!</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Seu email" className="newsletter-input" />
              <button className="newsletter-button">→</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Pizzaria Bella Vida - Todos os direitos reservados</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 