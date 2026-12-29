import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { BadgeCheck, Flame, HeartHandshake, Wheat } from "lucide-react";
import SplitText from "../reactbits/SplitText";
import BlurText from "../reactbits/BlurText";
import Reveal from "../reactbits/Reveal";
import CountUp from "../reactbits/CountUp";
import { ABOUT_FEATURES, STATS } from "../../data/site";
import "./About.css";

const FEATURE_ICONS = {
  wheat: Wheat,
  flame: Flame,
  heart: HeartHandshake,
};

export default function About() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section className="section section--light about on-light" id="historia">
      <div className="container about__grid">
        <Reveal className="about__media">
          <div className="about__frame" ref={frameRef}>
            <motion.img
              src="/img/chef.webp"
              srcSet="/img/chef-600.webp 600w, /img/chef.webp 900w"
              sizes="(max-width: 960px) 88vw, 42vw"
              width={900}
              height={1350}
              alt="Pizzaiolo da Bella Vida espalhando o molho de tomate sobre uma massa de fermentação natural"
              loading="lazy"
              decoding="async"
              style={reduce ? undefined : { y: imageY }}
            />
          </div>

          <div className="about__stamp" aria-hidden="true">
            <span className="about__stamp-num">2009</span>
            <span className="about__stamp-label">o ano em que o forno acendeu</span>
          </div>

          <div className="about__badge">
            <span className="about__badge-icon" aria-hidden="true">
              <BadgeCheck size={19} strokeWidth={1.8} />
            </span>
            <span>
              <strong>15 anos</strong>
              <small>de forno a lenha</small>
            </span>
          </div>
        </Reveal>

        <div className="about__content">
          <p className="eyebrow">Nossa história</p>
          <SplitText
            as="h2"
            className="section-title about__title"
            text="Uma família, *uma receita*, nenhuma pressa."
          />

          <BlurText
            as="p"
            className="about__text"
            text="Em 2009, a Bella Vida abriu as portas em uma esquina do Centro com uma promessa simples: fazer pizza como se fosse para a própria família. Desde então, a receita não mudou — e é exatamente por isso que ela funciona."
          />
          <Reveal delay={0.05}>
            <p className="about__text">
              A massa descansa 48 horas antes de virar pizza, o molho é feito no dia e o
              forno a lenha nunca apaga. O resultado é uma borda crocante, um miolo leve e
              aquele sabor que faz a mesa inteira ficar em silêncio por um instante.
            </p>
          </Reveal>

          <div className="about__features">
            {ABOUT_FEATURES.map((feature, index) => {
              const Icon = FEATURE_ICONS[feature.icon];
              return (
                <Reveal
                  key={feature.title}
                  className="about-feature"
                  delay={index * 0.08}
                  y={18}
                >
                  <span className="about-feature__icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="about__stats">
            {STATS.map((stat, index) => (
              <Reveal key={stat.label} className="about-stat" delay={index * 0.07} y={16}>
                <span className="about-stat__value">
                  <CountUp
                    to={stat.value}
                    decimals={stat.decimals ?? 0}
                    suffix={stat.suffix ?? ""}
                  />
                </span>
                <span className="about-stat__label">{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
