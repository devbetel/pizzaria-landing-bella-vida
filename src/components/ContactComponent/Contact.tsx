import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-section" id="contato">
      <div className="contact-background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="contact-container">
        <div className="contact-header" data-aos="fade-up">
          <div className="section-label">Fale Conosco</div>
          <h2 className="contact-title">
            Entre em <span className="title-highlight">Contato</span>
          </h2>
          <p className="contact-description">
            Estamos prontos para atender você! Seja para reservas, dúvidas ou sugestões.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info" data-aos="fade-right">
            <div className="info-card" data-aos="fade-up" data-aos-delay="100">
              <div className="info-icon-wrapper">
                <div className="info-icon">📍</div>
                <div className="icon-bg"></div>
              </div>
              <div className="info-content">
                <h3 className="info-title">Nosso Endereço</h3>
                <p className="info-text">Rua das Pizzas, 123<br/>Centro - São Paulo, SP</p>
                <a href="#" className="info-link">Ver no mapa →</a>
              </div>
            </div>

            <div className="info-card" data-aos="fade-up" data-aos-delay="200">
              <div className="info-icon-wrapper">
                <div className="info-icon">📞</div>
                <div className="icon-bg"></div>
              </div>
              <div className="info-content">
                <h3 className="info-title">Telefone & WhatsApp</h3>
                <p className="info-text">(11) 9999-9999<br/>Atendimento rápido</p>
                <a href="tel:11999999999" className="info-link">Ligar agora →</a>
              </div>
            </div>

            <div className="info-card" data-aos="fade-up" data-aos-delay="300">
              <div className="info-icon-wrapper">
                <div className="info-icon">⏰</div>
                <div className="icon-bg"></div>
              </div>
              <div className="info-content">
                <h3 className="info-title">Horário de Funcionamento</h3>
                <p className="info-text">Segunda - Domingo<br/>18h00 às 23h00</p>
                <div className="status-badge">
                  <span className="status-dot"></span>
                  Aberto agora
                </div>
              </div>
            </div>

            <div className="social-links" data-aos="fade-up" data-aos-delay="400">
              <h4 className="social-title">Siga-nos nas redes</h4>
              <div className="social-icons">
                <a href="#" className="social-icon" aria-label="Instagram">
                  <span>📷</span>
                </a>
                <a href="#" className="social-icon" aria-label="Facebook">
                  <span>👍</span>
                </a>
                <a href="#" className="social-icon" aria-label="Twitter">
                  <span>🐦</span>
                </a>
                <a href="#" className="social-icon" aria-label="TikTok">
                  <span>🎵</span>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper" data-aos="fade-left">
            <form className="contact-form">
              <div className="form-header">
                <h3 className="form-title">Envie sua mensagem</h3>
                <p className="form-subtitle">Responderemos o mais breve possível</p>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Nome Completo</label>
                  <div className="input-wrapper">
                    <span className="input-icon">👤</span>
                    <input 
                      type="text" 
                      placeholder="Digite seu nome" 
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <div className="input-wrapper">
                    <span className="input-icon">✉️</span>
                    <input 
                      type="email" 
                      placeholder="seu@email.com" 
                      className="form-input"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Telefone</label>
                <div className="input-wrapper">
                  <span className="input-icon">📱</span>
                  <input 
                    type="tel" 
                    placeholder="(11) 99999-9999" 
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Assunto</label>
                <div className="input-wrapper">
                  <span className="input-icon">📋</span>
                  <select className="form-input form-select">
                    <option value="">Selecione um assunto</option>
                    <option value="reserva">Reserva</option>
                    <option value="delivery">Delivery</option>
                    <option value="duvida">Dúvida</option>
                    <option value="sugestao">Sugestão</option>
                    <option value="outros">Outros</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Mensagem</label>
                <div className="input-wrapper">
                  <textarea 
                    placeholder="Digite sua mensagem aqui..." 
                    rows={5} 
                    className="form-textarea"
                    required
                  ></textarea>
                </div>
              </div>

              <button type="submit" className="form-button">
                <span className="button-text" onClick={() => alert("Este botão é apenas para demonstração.")}>Enviar Mensagem</span>
                <span className="button-icon">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;