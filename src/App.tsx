import { useCallback, useMemo, useState } from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import FlavorBand from "./components/FlavorBand/FlavorBand";
import Menu from "./components/Menu/Menu";
import Ritual from "./components/Ritual/Ritual";
import About from "./components/About/About";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import CartDrawer from "./components/Cart/CartDrawer";
import CartPill from "./components/Cart/CartPill";
import { PIZZAS } from "./data/site";
import "./components/reactbits/reactbits.css";

function App() {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  const addItem = useCallback((id: number) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }, []);

  const removeItem = useCallback((id: number) => {
    setCart((prev) => {
      const next = { ...prev };
      const quantity = (next[id] ?? 0) - 1;
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }, []);

  const deleteItem = useCallback((id: number) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const { count, subtotal } = useMemo(() => {
    let itemCount = 0;
    let total = 0;
    for (const [id, quantity] of Object.entries(cart)) {
      const pizza = PIZZAS.find((item) => item.id === Number(id));
      if (!pizza) continue;
      itemCount += quantity;
      total += pizza.price * quantity;
    }
    return { count: itemCount, subtotal: total };
  }, [cart]);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  return (
    <>
      <a href="#cardapio" className="skip-link">
        Pular para o cardápio
      </a>

      <Header cartCount={count} onOpenCart={openCart} />

      <main>
        <Hero />
        <FlavorBand />
        <Menu quantities={cart} onAdd={addItem} onRemove={removeItem} />
        <Ritual />
        <About />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <CartPill
        count={count}
        subtotal={subtotal}
        visible={count > 0 && !cartOpen}
        onClick={openCart}
      />
      <CartDrawer
        open={cartOpen}
        onClose={closeCart}
        quantities={cart}
        onAdd={addItem}
        onRemove={removeItem}
        onDelete={deleteItem}
      />

      <div className="grain" aria-hidden="true" />
    </>
  );
}

export default App;
