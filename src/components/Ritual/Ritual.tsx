import ScrollReveal from "../reactbits/ScrollReveal";
import Reveal from "../reactbits/Reveal";
import { RITUAL_STEPS } from "../../data/site";
import "./Ritual.css";

export default function Ritual() {
  return (
    <section className="section section--light ritual on-light" id="ritual">
      <div className="container">
        <div className="ritual__top">
          <p className="eyebrow">O ritual</p>
          <p className="ritual__index" aria-hidden="true">
            ( 02 )
          </p>
        </div>

        <ScrollReveal
          className="ritual__statement"
          text="Cada pizza começa 48 horas antes. O tempo é o nosso ingrediente secreto: a massa descansa, ganha leveza e encontra o fogo por exatos 90 segundos. O resto é *amor* — e receita de família."
        />

        <div className="ritual__steps">
          {RITUAL_STEPS.map((step, index) => (
            <Reveal key={step.number} className="ritual-step" delay={index * 0.1}>
              <span className="ritual-step__num">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="ritual__watermark" aria-hidden="true">
        Il tempo
      </div>
    </section>
  );
}
