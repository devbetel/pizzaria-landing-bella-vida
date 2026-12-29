import type { CSSProperties } from "react";
import { ArrowUpRight, Flame, MessageCircle, Star, Timer } from "lucide-react";
import Magnetic from "../reactbits/Magnetic";
import { whatsappLink } from "../../data/site";
import "./Hero.css";

function CircularSeal() {
  return (
    <div className="hero__seal" aria-hidden="true">
      <svg className="hero__seal-ring" viewBox="0 0 120 120">
        <defs>
          <path
            id="seal-circle"
            d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"
          />
        </defs>
        <text>
          <textPath href="#seal-circle" startOffset="0">
            FORNO A LENHA • DESDE 2009 •
          </textPath>
        </text>
      </svg>
      <span className="hero__seal-core">
        <Flame size={18} strokeWidth={1.8} />
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero-rise" style={{ "--d": "0.06s" } as CSSProperties}>
            Forno a lenha · Desde 2009
          </p>

          <h1 className="hero__title">
            <span className="mask-line">
              <span style={{ "--i": 0 } as CSSProperties}>Massa leve,</span>
            </span>
            <span className="mask-line">
              <span style={{ "--i": 1 } as CSSProperties}>fogo alto,</span>
            </span>
            <span className="mask-line">
              <span style={{ "--i": 2 } as CSSProperties}>
                <em className="accent">alma italiana.</em>
              </span>
            </span>
          </h1>

          <p className="hero__sub hero-rise" style={{ "--d": "0.44s" } as CSSProperties}>
            Fermentação natural de 48 horas, ingredientes selecionados e forno a lenha
            a 450 °C. A pizza que virou tradição no coração de São Paulo.
          </p>

          <div className="hero__cta hero-rise" style={{ "--d": "0.54s" } as CSSProperties}>
            <Magnetic strength={10} padding={40}>
              <a href="#cardapio" className="btn btn--primary">
                Ver cardápio
                <span className="btn__arrow">
                  <ArrowUpRight size={17} strokeWidth={2.2} />
                </span>
              </a>
            </Magnetic>
            <a
              href={whatsappLink("Olá! Quero fazer um pedido na Bella Vida.")}
              target="_blank"
              rel="noreferrer"
              className="btn btn--ghost"
            >
              <MessageCircle size={17} strokeWidth={1.9} />
              Pedir no WhatsApp
            </a>
          </div>

          <div className="hero__trust hero-rise" style={{ "--d": "0.64s" } as CSSProperties}>
            <span className="hero__stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((index) => (
                <Star key={index} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <p>
              <strong>4,9</strong> de avaliação
              <span className="hero__dot" aria-hidden="true" />
              10 mil+ clientes satisfeitos
            </p>
          </div>
        </div>

        <div className="hero__visual hero-rise" style={{ "--d": "0.18s" } as CSSProperties}>
          <div className="hero__rings" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="hero__pizza-glow" aria-hidden="true" />

          <Magnetic className="hero__pizza" strength={16} padding={70}>
            <img
              src="/img/pizza-hero.webp"
              srcSet="/img/pizza-hero-640.webp 640w, /img/pizza-hero.webp 1000w"
              sizes="(max-width: 980px) 82vw, 40vw"
              width={1000}
              height={1000}
              alt="Pizza artesanal de pepperoni assada no forno a lenha da Bella Vida"
              fetchPriority="high"
              decoding="async"
            />
          </Magnetic>

          <CircularSeal />

          <div className="hero__chip hero__chip--a">
            <span className="hero__chip-icon">
              <Timer size={18} strokeWidth={1.8} />
            </span>
            <span>
              <strong>48h</strong>
              <small>fermentação natural</small>
            </span>
          </div>

          <div className="hero__chip hero__chip--b">
            <span className="hero__chip-icon">
              <Flame size={18} strokeWidth={1.8} />
            </span>
            <span>
              <strong>450 °C</strong>
              <small>forno a lenha</small>
            </span>
          </div>
        </div>
      </div>

      <a href="#cardapio" className="hero__scroll" aria-label="Rolar para o cardápio">
        <span className="hero__scroll-line" aria-hidden="true" />
        Role para provar
      </a>
    </section>
  );
}
