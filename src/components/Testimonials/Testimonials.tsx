import { Quote, Star } from "lucide-react";
import SplitText from "../reactbits/SplitText";
import Reveal from "../reactbits/Reveal";
import Marquee from "../reactbits/Marquee";
import { TESTIMONIALS } from "../../data/site";
import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section className="section testimonials" id="depoimentos">
      <div className="container">
        <div className="testimonials__head">
          <div>
            <p className="eyebrow">Quem senta à mesa</p>
            <SplitText
              as="h2"
              className="section-title testimonials__title"
              text="Sabor que vira *assunto de família*."
            />
          </div>

          <Reveal className="rating" delay={0.1}>
            <span className="rating__num">4,9</span>
            <div className="rating__meta">
              <span className="rating__stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star key={index} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span>
                1.200+ avaliações
                <br />
                de clientes da casa
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.12}>
        <Marquee speed={42} gap={20} className="testimonials__marquee">
          {TESTIMONIALS.map((item, index) => (
            <figure className="t-card" key={item.name}>
              <div className="t-card__top">
                <span
                  className="t-card__stars"
                  role="img"
                  aria-label="Avaliação: 5 de 5 estrelas"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} size={13} fill="currentColor" strokeWidth={0} />
                  ))}
                </span>
                <Quote size={22} className="t-card__quote-mark" aria-hidden="true" />
              </div>

              <blockquote className="t-card__quote">“{item.quote}”</blockquote>

              <figcaption className="t-card__person">
                <span className="t-card__avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <span>
                  <strong>{item.name}</strong>
                  <small>
                    {item.neighborhood} · Pediu: {item.favorite}
                  </small>
                </span>
              </figcaption>
              <span className="t-card__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </figure>
          ))}
        </Marquee>
      </Reveal>
    </section>
  );
}
