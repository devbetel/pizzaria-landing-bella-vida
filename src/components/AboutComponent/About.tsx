import './About.css';

const About = () => {
  return (
    <section className="about-section" id="sobre">
      <div className="about-container">
        <div className="about-image" data-aos="fade-right">
          <div className="image-wrapper">
            <div className="image-border"></div>
            <img src="/chefe.jpg" alt="Chef" className="chef-image" />
            <div className="image-overlay">
              <div className="overlay-badge">
                <span className="badge-icon">⭐</span>
                <span className="badge-text">Chef Especialista</span>
              </div>
            </div>
          </div>
          <div className="decorative-elements">
            <div className="element element-1">🍕</div>
            <div className="element element-2">🧀</div>
            <div className="element element-3">🌿</div>
          </div>
        </div>

        <div className="about-content" data-aos="fade-left">
          <div className="section-label">Sobre Nós</div>
          <h2 className="about-title">
            Tradição e Sabor em
            <span className="title-highlight"> Cada Fatia</span>
          </h2>
          <p className="about-text">
            Desde 2009, a <strong>Pizzaria Bella Vida</strong> traz o autêntico sabor italiano 
            para sua mesa. Fundada por uma família apaixonada pela gastronomia, 
            mantemos a tradição de preparar cada pizza com ingredientes 
            selecionados e receitas passadas de geração em geração.
          </p>
          <p className="about-text">
            Nossa massa é feita diariamente com fermentação natural de 48 horas, 
            garantindo leveza e sabor incomparável. Cada pizza é uma obra de arte 
            criada com amor e dedicação.
          </p>

          <div className="about-features">
            <div className="feature-item" data-aos="fade-up" data-aos-delay="200">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🌾</div>
              </div>
              <h4 className="feature-title">Massa Artesanal</h4>
              <p className="feature-text">Fermentação natural de 48h</p>
            </div>
            <div className="feature-item" data-aos="fade-up" data-aos-delay="400">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🧀</div>
              </div>
              <h4 className="feature-title">Ingredientes Premium</h4>
              <p className="feature-text">Qualidade excepcional</p>
            </div>
            <div className="feature-item" data-aos="fade-up" data-aos-delay="600">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🔥</div>
              </div>
              <h4 className="feature-title">Forno a Lenha</h4>
              <p className="feature-text">Sabor autêntico italiano</p>
            </div>
          </div>

         
        </div>
      </div>
    </section>
  );
};

export default About;