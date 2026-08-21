import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/HeaderComponent/Header';

import './App.css';
import Hero from './components/HeroComponent/Hero';
import Menu from './components/MenuComponent/Menu';
import About from './components/AboutComponent/About';
import Contact from './components/ContactComponent/Contact';
import Footer from './components/FooterComponent/Footer';
import TransitionSection from './components/TransitionGradientComponent/TransitionGradient';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }, []);

  return (
    <div className="app-container">
      <Header />
      <Hero />
      <TransitionSection /> 
      <Menu />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;