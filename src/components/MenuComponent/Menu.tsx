import './Menu.css';

const Menu = () => {
  const pizzas = [
    {
      name: 'Margherita',
      description: 'Molho de tomate, mussarela, manjericão e azeite',
      price: 'R$ 45,00',
      image: '/pizza-carrosel-01.jpg'
    },
    {
      name: 'Pepperoni',
      description: 'Molho de tomate, mussarela e pepperoni',
      price: 'R$ 50,00',
      image: '/pizza-carrosel-02.jpg'
    },
    {
      name: 'Quattro Formaggi',
      description: 'Mussarela, gorgonzola, parmesão e provolone',
      price: 'R$ 55,00',
      image: '/pizza-carrosel-03.jpeg'
    },
    {
      name: 'Calabresa',
      description: 'Calabresa, cebola, mussarela e azeitonas',
      price: 'R$ 48,00',
      image: '/pizza-carrosel-04.jpg'
    },
    {
      name: 'Portuguesa',
      description: 'Presunto, ovos, cebola, azeitonas e mussarela',
      price: 'R$ 52,00',
      image: '/pizza-carrosel-05.jpg'
    },
    {
      name: 'Vegetariana',
      description: 'Tomate, pimentão, cebola, cogumelos e mussarela',
      price: 'R$ 47,00',
      image: '/pizza-carrosel-06.jpg'
    }
  ];

  return (
    <section className="menu-section" id="menu">
      <div className="menu-container">
        <div className="menu-header" data-aos="fade-up">
          <h2 className="menu-title">Nosso Cardápio</h2>
          <p className="menu-description">
            Sabores autênticos que vão conquistar seu paladar
          </p>
        </div>

        <div className="menu-grid">
          {pizzas.map((pizza, index) => (
            <div
              key={index}
              className="menu-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="card-image">
                <img src={pizza.image} alt={pizza.name} />
              </div>
              <h3 className="card-title">{pizza.name}</h3>
              <p className="card-description">{pizza.description}</p>
              <div className="card-footer">
                <span className="card-price">{pizza.price}</span>
                <button className="add-button" onClick={() => alert("Este botão é apenas para demonstração.")}>Adicionar</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;