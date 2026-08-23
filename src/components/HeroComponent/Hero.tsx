import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background"></div>
      <div className="hero-content">
        <div className="hero-text" data-aos="fade-up">
          <h2 className="hero-title">
            A Melhor Pizza
            <span className="title-highlight"> da Cidade</span>
          </h2>
          <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="200">
            Ingredientes frescos, massa artesanal e muito amor em cada fatia. 
            Experimente a tradição italiana com um toque brasileiro!
          </p>
          <div className="hero-buttons" data-aos="fade-up" data-aos-delay="400">
          <button className="primary-btn" onClick={() => alert("Este botão é apenas para demonstração.")}>
  Ver Cardápio
</button>
<button className="secondary-btn" onClick={() => alert("Este botão é apenas para demonstração.")}>
  Fazer Pedido
</button>
          </div>
        </div>
        
        <div className="hero-image" data-aos="zoom-in" data-aos-delay="600">
          <div className="pizza-circle">
            <span className="pizza-emoji">
                <img src='/pizza-01.png'
                className='pizza-image'
                alt='Imagem da Pizza'
                />
            </span>
          </div>
        </div>
      </div>
      <div className="hero-stats">
        <div className="stat-item" data-aos="fade-up" data-aos-delay="800">
          <h3 className="stat-number">15+</h3>
          <p className="stat-label">Anos de Tradição</p>
        </div>
        <div className="stat-item" data-aos="fade-up" data-aos-delay="1000">
          <h3 className="stat-number">50+</h3>
          <p className="stat-label">Sabores Únicos</p>
        </div>
        <div className="stat-item" data-aos="fade-up" data-aos-delay="1200">
          <h3 className="stat-number">10k+</h3>
          <p className="stat-label">Clientes Felizes</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;